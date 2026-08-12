//#region node_modules/.nitro/vite/services/ssr/assets/pin-D86MoZS8.js
async function hashPin(pin) {
	const data = new TextEncoder().encode(`teman-pulih::${pin}`);
	const digest = await crypto.subtle.digest("SHA-256", data);
	return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
var PIN_SESSION_KEY = "tp_pin_unlocked";
//#endregion
export { hashPin as n, PIN_SESSION_KEY as t };
