import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-Cjg9o7nC.mjs";
import { o as require_jsx_runtime, s as require_react } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as useAuth } from "./useAuth-C4i3S9PA.mjs";
import { n as cn, t as Button } from "./button-DRsC1qZi.mjs";
import { $ as LoaderCircle, E as ShieldAlert, G as Minus, Ot as CircleCheck, Q as Lock, X as Mail, at as KeyRound } from "../_libs/lucide-react.mjs";
import { a as DialogTitle, n as DialogContent, r as DialogDescription, t as Dialog } from "./dialog-QvoLaku2.mjs";
import { n as hashPin, t as PIN_SESSION_KEY } from "./pin-D86MoZS8.mjs";
import { n as jt, t as Lt } from "../_libs/input-otp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ResetPinModal-_7YPHnOd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var InputOTP = import_react.forwardRef(({ className, containerClassName, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lt, {
	ref,
	containerClassName: cn("flex items-center gap-2 has-[:disabled]:opacity-50", containerClassName),
	className: cn("disabled:cursor-not-allowed", className),
	...props
}));
InputOTP.displayName = "InputOTP";
var InputOTPGroup = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	className: cn("flex items-center", className),
	...props
}));
InputOTPGroup.displayName = "InputOTPGroup";
var InputOTPSlot = import_react.forwardRef(({ index, className, ...props }, ref) => {
	const { char, hasFakeCaret, isActive } = import_react.useContext(jt).slots[index];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		className: cn("relative flex h-9 w-9 items-center justify-center border-y border-r border-input text-sm shadow-sm transition-all first:rounded-l-md first:border-l last:rounded-r-md", isActive && "z-10 ring-1 ring-ring", className),
		...props,
		children: [char, hasFakeCaret && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pointer-events-none absolute inset-0 flex items-center justify-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-px animate-caret-blink bg-foreground duration-1000" })
		})]
	});
});
InputOTPSlot.displayName = "InputOTPSlot";
var InputOTPSeparator = import_react.forwardRef(({ ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	role: "separator",
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {})
}));
InputOTPSeparator.displayName = "InputOTPSeparator";
function ResetPinModal({ open, onOpenChange, onSuccess }) {
	const { user, refresh } = useAuth();
	const [step, setStep] = (0, import_react.useState)("request");
	const [otpCode, setOtpCode] = (0, import_react.useState)("");
	const [newPin, setNewPin] = (0, import_react.useState)("");
	const [confirmPin, setConfirmPin] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [resendCountdown, setResendCountdown] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		let timer;
		if (resendCountdown > 0) timer = setInterval(() => setResendCountdown((prev) => prev - 1), 1e3);
		return () => {
			if (timer) clearInterval(timer);
		};
	}, [resendCountdown]);
	const resetState = () => {
		setStep("request");
		setOtpCode("");
		setNewPin("");
		setConfirmPin("");
		setBusy(false);
	};
	const handleOpenChange = (newOpen) => {
		if (!newOpen) resetState();
		onOpenChange(newOpen);
	};
	const handleSendOtpCode = async () => {
		if (!user?.email) {
			toast.error("Email pengguna tidak ditemukan.");
			return;
		}
		setBusy(true);
		try {
			const redirectUrl = `${window.location.origin}/app?reset_pin=true`;
			const { error } = await supabase.auth.signInWithOtp({
				email: user.email,
				options: {
					shouldCreateUser: false,
					emailRedirectTo: redirectUrl
				}
			});
			if (error) throw error;
			toast.success(`Kode OTP 6-digit & Link telah dikirim ke ${user.email}`);
			setStep("verify_otp");
			setResendCountdown(60);
		} catch (err) {
			console.error("[Send OTP Error]", err);
			toast.error(err.message || "Gagal mengirim OTP ke email. Silakan coba lagi.");
		} finally {
			setBusy(false);
		}
	};
	const handleVerifyOtp = async () => {
		if (!user?.email) return;
		if (otpCode.length !== 6) {
			toast.error("Masukkan 6-digit kode OTP dari email kamu.");
			return;
		}
		setBusy(true);
		try {
			const { error } = await supabase.auth.verifyOtp({
				email: user.email,
				token: otpCode,
				type: "email"
			});
			if (error) throw error;
			toast.success("Verifikasi OTP berhasil! Silakan buat PIN 4-digit baru kamu.");
			setStep("set_new_pin");
		} catch (err) {
			console.error("[Verify OTP Error]", err);
			toast.error(err.message || "Kode OTP tidak valid atau sudah kedaluwarsa.");
		} finally {
			setBusy(false);
		}
	};
	const handleSaveNewPin = async () => {
		if (!user?.id) return;
		if (newPin.length !== 4 || confirmPin.length !== 4) {
			toast.error("PIN harus terdiri dari 4 digit angka.");
			return;
		}
		if (newPin !== confirmPin) {
			toast.error("Konfirmasi PIN tidak cocok. Pastikan kedua input PIN sama.");
			return;
		}
		setBusy(true);
		try {
			const hashedPin = await hashPin(newPin);
			const { error: updateErr } = await supabase.from("profiles").update({ pin_hash: hashedPin }).eq("id", user.id);
			if (updateErr) throw updateErr;
			sessionStorage.removeItem(PIN_SESSION_KEY);
			await refresh();
			toast.success("🔑 PIN Baru berhasil disimpan! Silakan coba masukkan PIN baru kamu.");
			handleOpenChange(false);
			if (onSuccess) onSuccess();
		} catch (err) {
			console.error("[Save New PIN Error]", err);
			toast.error(err.message || "Gagal menyimpan PIN baru. Silakan coba lagi.");
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: handleOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-md rounded-3xl p-6 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "h-7 w-7" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "mt-4 font-display text-lg font-bold text-foreground",
					children: step === "request" ? "Reset PIN 4-Digit via Email OTP" : step === "verify_otp" ? "Verifikasi Kode OTP Email" : "Buat PIN 4-Digit Baru"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "mt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed",
					children: step === "request" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						"Kami akan mengirimkan ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "text-foreground",
							children: "Kode OTP 6-digit"
						}),
						" ke email terdaftar kamu."
					] }) : step === "verify_otp" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						"Masukkan 6-digit kode OTP yang telah dikirim ke email ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "text-foreground",
							children: user?.email
						}),
						"."
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						"Verifikasi berhasil! Silakan buat dan konfirmasi ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "text-foreground",
							children: "PIN 4-digit baru"
						}),
						" kamu di bawah ini."
					] })
				}),
				step === "request" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 rounded-2xl border border-border/80 bg-muted/40 p-3.5 text-left text-xs text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-4 w-4 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] font-semibold text-muted-foreground uppercase tracking-wider",
								children: "Email Akun Kamu"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold truncate",
								children: user?.email
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => void handleSendOtpCode(),
						disabled: busy,
						className: "w-full rounded-full font-bold gap-2",
						children: busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), " Mengirim Kode OTP…"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-4 w-4" }), " Kirim Kode OTP ke Email"] })
					})]
				}),
				step === "verify_otp" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 space-y-4 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-semibold text-foreground block",
							children: "Masukkan 6-Digit Kode OTP:"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTP, {
								maxLength: 6,
								value: otpCode,
								onChange: setOtpCode,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InputOTPGroup, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 0 }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 1 }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 2 }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 3 }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 4 }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 5 })
								] })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => void handleVerifyOtp(),
							disabled: otpCode.length !== 6 || busy,
							className: "w-full rounded-full font-bold gap-2 mt-3",
							children: busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), " Memverifikasi OTP…"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-4 w-4" }), " Verifikasi Kode OTP"] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 flex items-center justify-between text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void handleSendOtpCode(),
								disabled: resendCountdown > 0 || busy,
								className: "font-medium text-primary hover:underline disabled:opacity-50",
								children: resendCountdown > 0 ? `Kirim ulang (${resendCountdown}s)` : "Kirim Ulang Kode OTP"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setStep("set_new_pin"),
								className: "font-medium text-muted-foreground hover:text-foreground underline",
								children: "Sudah klik Magic Link?"
							})]
						})
					]
				}),
				step === "set_new_pin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 space-y-4 text-left",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-semibold text-foreground mb-1.5 block",
							children: "PIN 4-Digit Baru:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-center sm:justify-start",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTP, {
								maxLength: 4,
								value: newPin,
								onChange: setNewPin,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InputOTPGroup, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 0 }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 1 }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 2 }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 3 })
								] })
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-semibold text-foreground mb-1.5 block",
							children: "Konfirmasi PIN 4-Digit Baru:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-center sm:justify-start",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTP, {
								maxLength: 4,
								value: confirmPin,
								onChange: setConfirmPin,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InputOTPGroup, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 0 }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 1 }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 2 }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 3 })
								] })
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => void handleSaveNewPin(),
							disabled: newPin.length !== 4 || confirmPin.length !== 4 || busy,
							className: "w-full rounded-full font-bold gap-2 mt-2",
							children: busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), " Menyimpan PIN Baru…"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), " Simpan & Terapkan PIN Baru"] })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 pt-3 border-t border-border/50 text-[11px] text-muted-foreground space-y-1.5 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 text-primary font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Alur Reset PIN:" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] leading-relaxed text-muted-foreground",
						children: "Kode OTP 6-digit dikirimkan ke email terdaftar kamu. Setelah diverifikasi, PIN 4-digit baru akan langsung aktif untuk membuka jurnal emosionalmu."
					})]
				})
			]
		})
	});
}
//#endregion
export { ResetPinModal as i, InputOTPGroup as n, InputOTPSlot as r, InputOTP as t };
