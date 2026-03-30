import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const webhookToken = Deno.env.get("ASAAS_WEBHOOK_TOKEN");

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const APP_URL = "https://app.educacaoativa.site";

async function findUserByEmail(email: string) {
  const { data } = await supabase.auth.admin.listUsers({ perPage: 1000 });
  return data?.users?.find((u) => u.email === email) ?? null;
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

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

  console.log("Asaas event:", event);

  const customerEmail =
    payment?.customerObject?.email || payment?.externalReference;

  if (!customerEmail) {
    console.error("No email found in webhook payload");
    return new Response("Missing customer email", { status: 400 });
  }

  try {
    // ✅ PAGAMENTO CONFIRMADO → ativa acesso
    if (
      event === "PAYMENT_RECEIVED" ||
      event === "PAYMENT_CONFIRMED" ||
      event === "SUBSCRIPTION_ACTIVATED"
    ) {
      const existingUser = await findUserByEmail(customerEmail);

      if (existingUser) {
        // Desbloqueia a conta e garante plano premium
        await supabase.auth.admin.updateUserById(existingUser.id, {
          ban_duration: "none",
        });
        await supabase
          .from("profiles")
          .update({ plano: "premium", ativo: true })
          .eq("id", existingUser.id);

        console.log("Conta reativada para:", customerEmail);
      } else {
        // Novo usuário → cria conta com plano premium
        const { data: newUser, error: createError } =
          await supabase.auth.admin.createUser({
            email: customerEmail,
            email_confirm: true,
            user_metadata: {
              nome:
                payment?.customerObject?.name ||
                customerEmail.split("@")[0],
            },
          });

        if (createError) {
          console.error("Erro ao criar usuário:", createError.message);
          return new Response("Error creating user", { status: 500 });
        }

        await supabase.from("profiles").upsert({
          id: newUser.user!.id,
          nome:
            payment?.customerObject?.name || customerEmail.split("@")[0],
          plano: "premium",
          ativo: true,
        });

        // Envia e-mail de convite para o usuário definir a senha
        await supabase.auth.admin.inviteUserByEmail(customerEmail, {
          redirectTo: `${APP_URL}/reset-password`,
          data: {
            nome:
              payment?.customerObject?.name || customerEmail.split("@")[0],
          },
        });

        console.log("Novo usuário criado e convite enviado:", customerEmail);
      }
    }

    // ❌ PAGAMENTO VENCIDO / ASSINATURA CANCELADA → bloqueia acesso
    if (
      event === "PAYMENT_OVERDUE" ||
      event === "PAYMENT_DELETED" ||
      event === "SUBSCRIPTION_INACTIVATED" ||
      event === "SUBSCRIPTION_DELETED"
    ) {
      const user = await findUserByEmail(customerEmail);

      if (user) {
        // Bloqueia o login da conta (ban de 100 anos)
        await supabase.auth.admin.updateUserById(user.id, {
          ban_duration: "876000h",
        });
        await supabase
          .from("profiles")
          .update({ ativo: false })
          .eq("id", user.id);

        console.log("Acesso bloqueado para:", customerEmail);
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
