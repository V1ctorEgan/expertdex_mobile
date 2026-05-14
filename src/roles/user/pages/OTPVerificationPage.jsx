import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { GhostButton } from "../../../components/ui/GhostButton.jsx";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { AuthBackButton } from "../../../components/common/AuthBackButton.jsx";

const OTP_SLOT_IDS = [
  "otp-slot-1",
  "otp-slot-2",
  "otp-slot-3",
  "otp-slot-4",
  "otp-slot-5",
  "otp-slot-6",
];

export function OTPVerificationPage() {
  const navigate = useNavigate();
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);

  const codeComplete = useMemo(
    () => digits.every((d) => d.length === 1),
    [digits],
  );

  function updateDigit(index, value) {
    const next = value.replace(/\D/g, "").slice(-1);
    const copy = [...digits];
    copy[index] = next;
    setDigits(copy);
  }

  return (
    <div className="min-h-screen  px-4 py-8">
      <section className="mx-auto w-full max-w-sm rounded-[28px] border border-white/10 bg-black/20 p-6 shadow-2xl backdrop-blur">
        <div className="mb-6 flex items-center justify-between">
          <AuthBackButton fallbackTo={USER_ROUTE_PATHS.AUTH} />
          <AppLogo size="sm" showText={false} />
          <span className="h-10 w-10" aria-hidden />
        </div>

        <div className="rounded-3xl bg-white p-5 shadow-xl">
          <h1 className="text-2xl font-black ">OTP Verification</h1>
          <p className="mt-2 text-sm text-slate-600">
            Enter the six-digit code sent to +234 803 555 0142.
          </p>

          <div className="mt-5 flex justify-between gap-2">
            {digits.map((digit, index) => (
              <input
                key={OTP_SLOT_IDS[index]}
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={1}
                value={digit}
                aria-label={`Digit ${index + 1}`}
                onChange={(event) => updateDigit(index, event.target.value)}
                className="h-12 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-center text-lg font-bold text-[var(--color-text-primary)] shadow-inner outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/25"
              />
            ))}
          </div>

          <PrimaryButton
            type="button"
            className="mt-5 rounded-2xl"
            disabled={!codeComplete}
            onClick={() => navigate(USER_ROUTE_PATHS.OTP_SUCCESS)}
          >
            Verify
          </PrimaryButton>
          <GhostButton
            type="button"
            className="mt-3 rounded-2xl"
            onClick={() => navigate(-1)}
          >
            Resend code
          </GhostButton>
        </div>
      </section>
    </div>
  );
}
