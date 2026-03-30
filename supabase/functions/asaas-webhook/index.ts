import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const webhookToken = Deno.env.get("ASAAS_WEBHOOK_TOKEN");

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const APP_URL = "https://app.educacaoativa.site";

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  // Verify webhook token if configured
  if (webhookToken) {
    const token = req.headers.get("asaas-access-token");
    if (token !== webhookToken) {
      console.error("Invalid webhook token");
      return new Response("Unauthorized", { status: 401 });
    }
  }

  let body: any;
  try {
    body = await req.json();
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  const event = body.event as string;
  const payment = body.payment;

  console.log("Asaas event:", event, "customer:", payment?.customer);

  // Get customer email from Asaas
  const customerEmail = payment?.customerObject?.email || payment?.externalReference;

  if (!customerEmail) {
    console.error("No email found in webhook payload");
    return new Response("Missing customer email", { status: 400 });
  }

  try {
    // PAYMENT CONFIRMED → activate/create user
    if (
      event === "PAYMENT_RECEIVED" ||
      event === "PAYMENT_CONFIRMED" ||
      event === "SUBSCRIPTION_ACTIVATED"
    ) {
      // Check if user already exists in auth
      const { data: users } = await supabase.auth.admin.listUsers();
      const existingUser = users?.users?.find((u) => u.email === customerEmail);

      if (existingUser) {
        // User exists → update plan to premium
        await supabase
          .from("profiles")
          .update({ plano: "premium" })
          .eq("id", existingUser.id);

        console.log("Plan updated to premium for:", customerEmail);
      } else {
        // New user → create account and send invite email
        const { data: newUser, error: createError } =
          await supabase.auth.admin.createUser({
            email: customerEmail,
            email_confirm: true,
            user_metadata: {
              nome: payment?.customerObject?.name || customerEmail.split("@")[0],
            },
          });

        if (createError) {
          console.error("Error creating user:", createError.message);
          return new Response("Error creating user", { status: 500 });
        }

        // Set premium plan in profile
        await supabase.from("profiles").upsert({
          id: newUser.user!.id,
          nome: payment?.customerObject?.name || customerEmail.split("@")[0],
          plano: "premium",
        });

        // Send password setup email
        await supabase.auth.admin.generateLink({
          type: "recovery",
          email: customerEmail,
          options: { redirectTo: `${APP_URL}/reset-password` },
        });

        // Use Supabase invite to send email with set-password link
        await supabase.auth.admin.inviteUserByEmail(customerEmail, {
          redirectTo: `${APP_URL}/reset-password`,
          data: {
            nome: payment?.customerObject?.name || customerEmail.split("@")[0],
          },
        });

        console.log("New user created and invite sent to:", customerEmail);
      }
    }

    // PAYMENT OVERDUE / SUBSCRIPTION INACTIVATED → downgrade plan
    if (
      event === "PAYMENT_OVERDUE" ||
      event === "PAYMENT_DELETED" ||
      event === "SUBSCRIPTION_INACTIVATED" ||
      event === "SUBSCRIPTION_DELETED"
    ) {
      const { data: users } = await supabase.auth.admin.listUsers();
      const user = users?.users?.find((u) => u.email === customerEmail);

      if (user) {
        await supabase
          .from("profiles")
          .update({ plano: "gratuito" })
          .eq("id", user.id);

        console.log("Plan downgraded to gratuito for:", customerEmail);
      }
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("Webhook error:", error.message);
    return new Response("Internal error", { status: 500 });
  }
});
