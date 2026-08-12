import { t as supabase } from "./client-Cjg9o7nC.mjs";
import { c as createServerFn } from "./createServerFn-CIHAFgYl.mjs";
import { t as activateUserTierAndMembership } from "./mayar-ClEgFqmJ.mjs";
import { t as createServerRpc } from "./createServerRpc-B90ckaqP.mjs";
import processModule from "node:process";
import { Buffer } from "node:buffer";
import crypto from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/mayar-Bjm8xUH4.js
var processMayarWebhookServerFn_createServerFn_handler = createServerRpc({
	id: "816a6ebc294593eb1170359cdb2940c1cbadb487456f31d25de4e7f0e9dab969",
	name: "processMayarWebhookServerFn",
	filename: "src/routes/api/webhooks/mayar.ts"
}, (opts) => processMayarWebhookServerFn.__executeServer(opts));
var processMayarWebhookServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(processMayarWebhookServerFn_createServerFn_handler, async ({ data }) => {
	return await handleMayarWebhookPayload(data.payload, {
		headers: data.headers,
		secretToken: data.secretToken,
		rawBody: data.rawBody
	});
});
async function handleMayarWebhookPayload(payload, options) {
	if (!payload) return {
		success: false,
		message: "Empty payload"
	};
	const expectedSecret = options?.secretToken || (typeof processModule !== "undefined" ? processModule.env.MAYAR_WEBHOOK_SECRET || processModule.env.MAYAR_API_KEY : void 0);
	if (expectedSecret && expectedSecret.trim().length > 0) {
		const authHeader = options?.headers?.["authorization"] || options?.headers?.["Authorization"] || "";
		const signatureHeader = options?.headers?.["x-mayar-signature"] || options?.headers?.["X-Mayar-Signature"] || "";
		const tokenHeader = options?.headers?.["x-webhook-token"] || options?.headers?.["X-Webhook-Token"] || "";
		const queryOrBodySecret = payload.secret || payload.token || payload.webhook_secret || "";
		let isHmacValid = false;
		if (signatureHeader) try {
			const bodyToSign = options?.rawBody || (typeof payload === "string" ? payload : JSON.stringify(payload));
			const computedHmac = crypto.createHmac("sha256", expectedSecret).update(bodyToSign).digest("hex");
			if (signatureHeader === computedHmac || signatureHeader.length === computedHmac.length && crypto.timingSafeEqual(Buffer.from(signatureHeader), Buffer.from(computedHmac))) isHmacValid = true;
		} catch (e) {
			console.warn("[Mayar Webhook] HMAC verification exception:", e);
		}
		if (!(isHmacValid || authHeader.includes(expectedSecret) || signatureHeader === expectedSecret || tokenHeader === expectedSecret || queryOrBodySecret === expectedSecret || options?.secretToken === expectedSecret)) {
			console.warn("[Mayar Webhook] Security Alert: Webhook request failed HMAC/Secret verification");
			return {
				success: false,
				error: "Unauthorized: Invalid webhook signature or token"
			};
		}
	}
	const eventStr = (payload.event || payload.type || "").toLowerCase();
	const statusStr = (payload.status || payload.data?.status || payload.data?.paymentStatus || payload.data?.payment_status || payload.data?.linkStatus || "").toString().toLowerCase();
	const isPaidEvent = eventStr.includes("payment.received") || eventStr.includes("payment.success") || eventStr.includes("payment.settled") || eventStr.includes("invoice.paid") || eventStr.includes("transaction.success");
	const isPaidStatus = [
		"paid",
		"success",
		"successful",
		"settlement",
		"completed",
		"lunas",
		"done",
		"closed"
	].includes(statusStr) || Boolean(payload.data?.isPaid || payload.data?.paid);
	const isPaid = isPaidEvent || isPaidStatus;
	const txId = payload.transaction_id || payload.transactionId || payload.data?.extraData?.transactionId || payload.extraData?.transactionId || payload.data?.id || payload.id;
	if (isPaid && txId) {
		let { data: txn } = await supabase.from("transactions").select("*").or(`id.eq.${txId},mayar_payment_id.eq.${txId}`).maybeSingle();
		if (txn) {
			const paidAt = (/* @__PURE__ */ new Date()).toISOString();
			await supabase.from("transactions").update({
				status: "paid",
				paid_at: paidAt
			}).eq("id", txn.id);
			txn.status = "paid";
			txn.paid_at = paidAt;
			await activateUserTierAndMembership(txn, {
				isNewPayment: true,
				forceRecalculate: true
			});
		}
	}
	return { success: true };
}
//#endregion
export { processMayarWebhookServerFn_createServerFn_handler };
