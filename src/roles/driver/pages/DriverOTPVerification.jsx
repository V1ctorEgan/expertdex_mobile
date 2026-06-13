import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { GhostButton } from "../../../components/ui/GhostButton.jsx";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { DRIVER_ROUTE_PATHS } from "../../../constants/appRoutes.js";

const OTP_SLOT_IDS = [
  "otp-slot-1",
  "otp-slot-2",
  "otp-slot-3",
  "otp-slot-4",
  "otp-slot-5",
  "otp-slot-6",
];

export function DriverOTPVerification() {
  const navigate = useNavigate();

  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [submitting, setSubmitting] = useState(false);
  const inputRefs = useRef([]);

  
  const nextRoute = DRIVER_ROUTE_PATHS.AUTH_PROCESSING;

  const codeComplete = useMemo(() => digits.every((d) => d.length === 1), [digits]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const submitOTP = useCallback(() => {
    if (!codeComplete) return;
    const otpCode = digits.join("");
    setSubmitting(true);
    console.log("Driver OTP submit", { otp: otpCode});
    navigate(nextRoute);
  }, [codeComplete, digits, navigate, nextRoute]);

  const updateDigit = (index, value) => {
    const nextValue = value.replace(/\D/g, "").slice(-1);
    setDigits((previous) => {
      const updated = [...previous];
      updated[index] = nextValue;
      return updated;
    });

    if (nextValue && index < OTP_SLOT_IDS.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, event) => {
    if (event.key === "Backspace") {
      if (digits[index]) {
        setDigits((previous) => {
          const updated = [...previous];
          updated[index] = "";
          return updated;
        });
      } else if (index > 0) {
        setDigits((previous) => {
          const updated = [...previous];
          updated[index - 1] = "";
          return updated;
        });
        inputRefs.current[index - 1]?.focus();
        event.preventDefault();
      }
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_SLOT_IDS.length);
    if (!pasted) return;
    const nextDigits = Array.from({ length: OTP_SLOT_IDS.length }, (_, index) => pasted[index] || "");
    setDigits(nextDigits);
    const nextIndex = Math.min(pasted.length, OTP_SLOT_IDS.length - 1);
    inputRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="min-h-screen bg-[url('/image/bgimage.png')] bg-cover  bg-no-repeat px-3">
      <div className="mx-auto max-w-md space-y-6">
        {/* Back Button */}

        <button
          onClick={() => navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-(--color-background)"
        >
          <ArrowLeft className="h-5 w-5 text-white/60" />
        </button>
        <div className="flex items-center justify-center">
          <AppLogo size="lg" showText={false} />
        </div>

        <div className="rounded-4xl border border-(--color-border) bg-white/10 p-6 shadow-sm">
          <div className="space-y-4 text-center">
            <h1 className="text-2xl font-bold text-(--color-text-primary)">OTP Verification</h1>
            <p className="text-sm leading-6 text-(--color-text-secondary)">
              Enter the six-digit code sent to your phone to continue.
            </p>
          </div>

          <div className="mt-6 space-y-5">
            <div className="rounded-3xl border border-slate-200/10 bg-slate-50/20 p-5 shadow-sm">
              <div className="grid grid-cols-6 gap-3">
                {digits.map((digit, index) => (
                  <input
                    key={OTP_SLOT_IDS[index]}
                    ref={(el) => (inputRefs.current[index] = el)}
                    value={digit}
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={1}
                    aria-label={`Digit ${index + 1}`}
                    onChange={(event) => updateDigit(index, event.target.value)}
                    onKeyDown={(event) => handleKeyDown(index, event)}
                    onPaste={handlePaste}
                    className="h-14 w-full rounded-3xl border border-slate-200 bg-white text-center text-2xl font-semibold text-slate-900 shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-(--color-primary)/20"
                  />
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <PrimaryButton
                type="button"
                className="w-full rounded-3xl"
                disabled={!codeComplete || submitting}
                onClick={submitOTP}
              >
                Verify
              </PrimaryButton>
              <GhostButton
                type="button"
                className="w-full rounded-3xl"
                onClick={() => console.log("Driver OTP resend requested")}
              >
                Resend code
              </GhostButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
