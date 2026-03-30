import { Router, type IRouter } from "express";
import { supabase } from "../lib/supabase";
import { logger } from "../lib/logger";

const router: IRouter = Router();

const APP_URL = process.env.APP_URL || "https://app.educacaoativa.site";
const webhookToken = process.env.ASAAS_WEBHOOK_TOKEN;
const isSandbox = process.env.NODE_ENV !== "production";
const asaasBaseUrl = isSandbox
  ? "https://api-sandbox.asaas.com/v3"
  : "https://api.asaas.com/v3";

function getAsaasApiKey(): string | undefined {
  const key = isSandbox
    ? process.env.ASAAS_SANDBOX_API_KEY
    : process.env.ASAAS_API_KEY;
  return key?.trim();
}

async function findUserByEmail(email: string) {
  const { data } = await supabase.auth.admin.listUsers({ perPage: 1000 });
  return data?.users?.find((u) => u.email === email) ?? null;
}

async function fetchCustomerFromAsaas(customerId: string): Promise<{ email?: string; name?: string } | null> {
  const asaasApiKey = getAsaasApiKey();
  if (!asaasApiKey || !customerId) return null;
  try {
    const response = await fetch(`${asaasBaseUrl}/customers/${customerId}`, {
      headers: { access_token: asaasApiKey },
    });
    if (!response.ok) {
      const errorBody = await response.text();
      logger.error({ customerId, status: response.status, body: errorBody, keyDefined: !!asaasApiKey, keyLength: asaasApiKey?.length }, "Falha ao buscar cliente no Asaas");
      return null;
    }
    const data = await response.json() as any;
    return { email: data.email, name: data.name };
  } catch (err: any) {
    logger.error({ error: err.message }, "Erro ao chamar API do Asaas");
    return null;
  }
}

router.post("/webhooks/asaas", async (req, res) => {
  if (webhookToken) {
    const token = req.headers["asaas-access-token"];
    if (token !== webhookToken) {
      logger.error("Invalid Asaas webhook token");
      res.status(401).json({ error: "Unauthorized" });
      return;
    }
  }

  const body = req.body;
  const event = body?.event as string;
  const payment = body?.payment;

  logger.info({ event, customerId: payment?.customer }, "Asaas webhook received");

  const handledEvents = [
    "PAYMENT_RECEIVED",
    "PAYMENT_CONFIRMED",
    "SUBSCRIPTION_ACTIVATED",
    "PAYMENT_OVERDUE",
    "PAYMENT_DELETED",
    "SUBSCRIPTION_INACTIVATED",
    "SUBSCRIPTION_DELETED",
  ];

  if (!handledEvents.includes(event)) {
    res.status(200).json({ ok: true, skipped: true });
    return;
  }

  let customerEmail: string | undefined =
    payment?.customerObject?.email || payment?.externalReference || undefined;
  let customerName: string | undefined =
    payment?.customerObject?.name || undefined;

  if (!customerEmail && payment?.customer) {
    logger.info({ customerId: payment.customer }, "Email não veio no payload, buscando na API do Asaas");
    const customerData = await fetchCustomerFromAsaas(payment.customer);
    if (customerData?.email) {
      customerEmail = customerData.email;
      customerName = customerData.name;
      logger.info({ email: customerEmail }, "Email obtido via API do Asaas");
    }
  }

  if (!customerEmail) {
    logger.error({ event, customerId: payment?.customer }, "Email do cliente não encontrado");
    res.status(200).json({ ok: true, warning: "Missing customer email" });
    return;
  }

  try {
    if (
      event === "PAYMENT_RECEIVED" ||
      event === "PAYMENT_CONFIRMED" ||
      event === "SUBSCRIPTION_ACTIVATED"
    ) {
      const existingUser = await findUserByEmail(customerEmail);

      if (existingUser) {
        await supabase.auth.admin.updateUserById(existingUser.id, {
          ban_duration: "none",
        });
        await supabase
          .from("profiles")
          .update({ plano: "premium", ativo: true })
          .eq("id", existingUser.id);

        logger.info({ email: customerEmail }, "Conta reativada - plano premium");
      } else {
        const { data: newUser, error: createError } =
          await supabase.auth.admin.createUser({
            email: customerEmail,
            email_confirm: true,
            user_metadata: {
              nome: customerName || customerEmail.split("@")[0],
            },
          });

        if (createError || !newUser.user) {
          logger.error({ error: createError?.message }, "Erro ao criar usuário");
          res.status(500).json({ error: "Error creating user" });
          return;
        }

        await supabase.from("profiles").upsert({
          id: newUser.user.id,
          nome: customerName || customerEmail.split("@")[0],
          plano: "premium",
          ativo: true,
        });

        await supabase.auth.admin.inviteUserByEmail(customerEmail, {
          redirectTo: `${APP_URL}/reset-password`,
          data: { nome: customerName || customerEmail.split("@")[0] },
        });

        logger.info({ email: customerEmail }, "Novo usuário criado e convite enviado");
      }
    }

    if (
      event === "PAYMENT_OVERDUE" ||
      event === "PAYMENT_DELETED" ||
      event === "SUBSCRIPTION_INACTIVATED" ||
      event === "SUBSCRIPTION_DELETED"
    ) {
      const user = await findUserByEmail(customerEmail);

      if (user) {
        await supabase.auth.admin.updateUserById(user.id, {
          ban_duration: "876000h",
        });
        await supabase
          .from("profiles")
          .update({ ativo: false })
          .eq("id", user.id);

        logger.info({ email: customerEmail }, "Acesso bloqueado");
      }
    }

    res.status(200).json({ ok: true });
  } catch (error: any) {
    logger.error({ error: error.message }, "Asaas webhook error");
    res.status(500).json({ error: "Internal error" });
  }
});

export default router;
