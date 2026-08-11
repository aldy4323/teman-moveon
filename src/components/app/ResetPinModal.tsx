import { useState, useEffect } from "react";
import { KeyRound, Mail, Loader2, CheckCircle2, ShieldAlert, Lock } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { PIN_SESSION_KEY, hashPin } from "@/lib/pin";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

interface ResetPinModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function ResetPinModal({ open, onOpenChange, onSuccess }: ResetPinModalProps) {
  const { user, refresh } = useAuth();
  const [step, setStep] = useState<"request" | "verify_otp" | "set_new_pin">("request");
  const [otpCode, setOtpCode] = useState("");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [busy, setBusy] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (resendCountdown > 0) {
      timer = setInterval(() => setResendCountdown((prev) => prev - 1), 1000);
    }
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

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      resetState();
    }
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
          emailRedirectTo: redirectUrl,
        },
      });

      if (error) throw error;

      toast.success(`Kode OTP 6-digit & Link telah dikirim ke ${user.email}`);
      setStep("verify_otp");
      setResendCountdown(60);
    } catch (err: any) {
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
        type: "email",
      });

      if (error) throw error;

      toast.success("Verifikasi OTP berhasil! Silakan buat PIN 4-digit baru kamu.");
      setStep("set_new_pin");
    } catch (err: any) {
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

      // Save new pin_hash to DB
      const { error: updateErr } = await supabase
        .from("profiles")
        .update({ pin_hash: hashedPin })
        .eq("id", user.id);

      if (updateErr) throw updateErr;

      // Reset unlocked session state
      sessionStorage.removeItem(PIN_SESSION_KEY);
      await refresh();

      toast.success("🔑 PIN Baru berhasil disimpan! Silakan coba masukkan PIN baru kamu.");

      handleOpenChange(false);
      if (onSuccess) {
        onSuccess();
      }
    } catch (err: any) {
      console.error("[Save New PIN Error]", err);
      toast.error(err.message || "Gagal menyimpan PIN baru. Silakan coba lagi.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md rounded-3xl p-6 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary">
          <KeyRound className="h-7 w-7" />
        </div>

        <DialogTitle className="mt-4 font-display text-lg font-bold text-foreground">
          {step === "request"
            ? "Reset PIN 4-Digit via Email OTP"
            : step === "verify_otp"
            ? "Verifikasi Kode OTP Email"
            : "Buat PIN 4-Digit Baru"}
        </DialogTitle>

        <DialogDescription className="mt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          {step === "request" ? (
            <>
              Kami akan mengirimkan <strong className="text-foreground">Kode OTP 6-digit</strong> ke email terdaftar kamu.
            </>
          ) : step === "verify_otp" ? (
            <>
              Masukkan 6-digit kode OTP yang telah dikirim ke email <strong className="text-foreground">{user?.email}</strong>.
            </>
          ) : (
            <>
              Verifikasi berhasil! Silakan buat dan konfirmasi <strong className="text-foreground">PIN 4-digit baru</strong> kamu di bawah ini.
            </>
          )}
        </DialogDescription>

        {step === "request" && (
          <div className="mt-5 space-y-4">
            <div className="flex items-center gap-3 rounded-2xl border border-border/80 bg-muted/40 p-3.5 text-left text-xs text-foreground">
              <Mail className="h-4 w-4 shrink-0 text-primary" />
              <div className="min-w-0">
                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Email Akun Kamu</p>
                <p className="font-bold truncate">{user?.email}</p>
              </div>
            </div>

            <Button
              onClick={() => void handleSendOtpCode()}
              disabled={busy}
              className="w-full rounded-full font-bold gap-2"
            >
              {busy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Mengirim Kode OTP…
                </>
              ) : (
                <>
                  <Mail className="h-4 w-4" /> Kirim Kode OTP ke Email
                </>
              )}
            </Button>
          </div>
        )}

        {step === "verify_otp" && (
          <div className="mt-5 space-y-4 text-center">
            <label className="text-xs font-semibold text-foreground block">
              Masukkan 6-Digit Kode OTP:
            </label>
            <div className="flex justify-center">
              <InputOTP maxLength={6} value={otpCode} onChange={setOtpCode}>
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
            </div>

            <Button
              onClick={() => void handleVerifyOtp()}
              disabled={otpCode.length !== 6 || busy}
              className="w-full rounded-full font-bold gap-2 mt-3"
            >
              {busy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Memverifikasi OTP…
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" /> Verifikasi Kode OTP
                </>
              )}
            </Button>

            <div className="pt-2 flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => void handleSendOtpCode()}
                disabled={resendCountdown > 0 || busy}
                className="font-medium text-primary hover:underline disabled:opacity-50"
              >
                {resendCountdown > 0 ? `Kirim ulang (${resendCountdown}s)` : "Kirim Ulang Kode OTP"}
              </button>
              <button
                type="button"
                onClick={() => setStep("set_new_pin")}
                className="font-medium text-muted-foreground hover:text-foreground underline"
              >
                Sudah klik Magic Link?
              </button>
            </div>
          </div>
        )}

        {step === "set_new_pin" && (
          <div className="mt-5 space-y-4 text-left">
            <div>
              <label className="text-xs font-semibold text-foreground mb-1.5 block">
                PIN 4-Digit Baru:
              </label>
              <div className="flex justify-center sm:justify-start">
                <InputOTP maxLength={4} value={newPin} onChange={setNewPin}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                  </InputOTPGroup>
                </InputOTP>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground mb-1.5 block">
                Konfirmasi PIN 4-Digit Baru:
              </label>
              <div className="flex justify-center sm:justify-start">
                <InputOTP maxLength={4} value={confirmPin} onChange={setConfirmPin}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                  </InputOTPGroup>
                </InputOTP>
              </div>
            </div>

            <Button
              onClick={() => void handleSaveNewPin()}
              disabled={newPin.length !== 4 || confirmPin.length !== 4 || busy}
              className="w-full rounded-full font-bold gap-2 mt-2"
            >
              {busy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Menyimpan PIN Baru…
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" /> Simpan &amp; Terapkan PIN Baru
                </>
              )}
            </Button>
          </div>
        )}

        <div className="mt-4 pt-3 border-t border-border/50 text-[11px] text-muted-foreground space-y-1.5 text-left">
          <div className="flex items-center gap-1.5 text-primary font-medium">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
            <span>Alur Reset PIN:</span>
          </div>
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            Kode OTP 6-digit dikirimkan ke email terdaftar kamu. Setelah diverifikasi, PIN 4-digit baru akan langsung aktif untuk membuka jurnal emosionalmu.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
