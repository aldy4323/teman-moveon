import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { activateUserTierAndMembership } from "@/lib/mayar";
import crypto from "crypto";

export const Route = createFileRoute("/api/webhooks/mayar")({
  loader: async () => {
    return { status: "Mayar Webhook API Active" };
  },
});

export const processMayarWebhookServerFn = createServerFn({ method: "POST" })
  .validator((data: { payload: any; secretToken?: string; headers?: Record<string, string>; rawBody?: string }) => data)
  .handler(async ({ data }) => {
    return await handleMayarWebhookPayload(data.payload, {
      headers: data.headers,
      secretToken: data.secretToken,
      rawBody: data.rawBody,
    });
  });

export async function handleMayarWebhookPayload(
  payload: any,
  options?: { headers?: Record<string, string>; secretToken?: string; rawBody?: string }
) {
  if (!payload) return { success: false, message: "Empty payload" };

  // 1. Webhook Security & HMAC Signature Validation
  const expectedSecret =
    options?.secretToken ||
    (typeof process !== "undefined"
      ? process.env.MAYAR_WEBHOOK_SECRET || process.env.MAYAR_API_KEY
      : import.meta.env.MAYAR_WEBHOOK_SECRET || import.meta.env.VITE_MAYAR_API_KEY);

  if (expectedSecret && expectedSecret.trim().length > 0) {
    const authHeader = options?.headers?.["authorization"] || options?.headers?.["Authorization"] || "";
    const signatureHeader = options?.headers?.["x-mayar-signature"] || options?.headers?.["X-Mayar-Signature"] || "";
    const tokenHeader = options?.headers?.["x-webhook-token"] || options?.headers?.["X-Webhook-Token"] || "";
    const queryOrBodySecret = payload.secret || payload.token || payload.webhook_secret || "";

    let isHmacValid = false;
    if (signatureHeader) {
      try {
        const bodyToSign = options?.rawBody || (typeof payload === "string" ? payload : JSON.stringify(payload));
        const computedHmac = crypto
          .createHmac("sha256", expectedSecret)
          .update(bodyToSign)
          .digest("hex");
          
        if (
          signatureHeader === computedHmac ||
          (signatureHeader.length === computedHmac.length &&
            crypto.timingSafeEqual(Buffer.from(signatureHeader), Buffer.from(computedHmac)))
        ) {
          isHmacValid = true;
        }
      } catch (e) {
        console.warn("[Mayar Webhook] HMAC verification exception:", e);
      }
    }

    const isVerified =
      isHmacValid ||
      authHeader.includes(expectedSecret) ||
      signatureHeader === expectedSecret ||
      tokenHeader === expectedSecret ||
      queryOrBodySecret === expectedSecret ||
      options?.secretToken === expectedSecret;

    if (!isVerified) {
      console.warn("[Mayar Webhook] Security Alert: Webhook request failed HMAC/Secret verification");
      return { success: false, error: "Unauthorized: Invalid webhook signature or token" };
    }
  }

  const eventStr = (payload.event || payload.type || "").toLowerCase();
  const statusStr = (
    payload.status ||
    payload.data?.status ||
    payload.data?.paymentStatus ||
    payload.data?.payment_status ||
    payload.data?.linkStatus ||
    ""
  )
    .toString()
    .toLowerCase();

  const isPaidEvent =
    eventStr.includes("payment.received") ||
    eventStr.includes("payment.success") ||
    eventStr.includes("payment.settled") ||
    eventStr.includes("invoice.paid") ||
    eventStr.includes("transaction.success");

  const isPaidStatus =
    ["paid", "success", "successful", "settlement", "completed", "lunas", "done", "closed"].includes(
      statusStr
    ) || Boolean(payload.data?.isPaid || payload.data?.paid);

  const isPaid = isPaidEvent || isPaidStatus;

  // Extract transaction ID from any location in Mayar webhook payload
  const txId =
    payload.transaction_id ||
    payload.transactionId ||
    payload.data?.extraData?.transactionId ||
    payload.extraData?.transactionId ||
    payload.data?.id ||
    payload.id;

  if (isPaid && txId) {
    // Look up transaction by UUID or Mayar payment ID
    let { data: txn } = await supabase
      .from("transactions")
      .select("*")
      .or(`id.eq.${txId},mayar_payment_id.eq.${txId}`)
      .maybeSingle();

    if (txn) {
      const paidAt = new Date().toISOString();

      await supabase
        .from("transactions")
        .update({ status: "paid", paid_at: paidAt })
        .eq("id", txn.id);

      txn.status = "paid";
      txn.paid_at = paidAt;

      await activateUserTierAndMembership(txn, { isNewPayment: true, forceRecalculate: true });
    }
  }

  return { success: true };
}

