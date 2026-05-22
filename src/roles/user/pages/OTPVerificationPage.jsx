import { useMemo, useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { GhostButton } from "../../../components/ui/GhostButton.jsx";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { AppLogo } from "../../../components/common/AppLogo.jsx";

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
  const [submitting, setSubmitting] = useState(false);
  const inputRefs = useRef([]);

  const firstEmptyIndex = digits.findIndex((digit) => digit === "");
  const codeComplete = useMemo(
    () => digits.every((d) => d.length === 1),
    [digits],
  );

  const handleInputFocus = (index) => {
    if (firstEmptyIndex !== -1 && index !== firstEmptyIndex) {
      inputRefs.current[firstEmptyIndex]?.focus();
    }
  };

  const submitOTP = useCallback(() => {
    if (!codeComplete) return;
    const otpCode = digits.join("");
    setSubmitting(true);
    console.log("OTP submit", { otp: otpCode });
    navigate(USER_ROUTE_PATHS.OTP_SUCCESS);
  }, [codeComplete, digits, navigate]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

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

  const handleInputWrapperClick = () => {
    inputRefs.current[firstEmptyIndex !== -1 ? firstEmptyIndex : 0]?.focus();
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
    <div className="min-h-screen bg-white px-5 py-6">
      <div className="mx-auto w-full max-w-md">
        <div className="border border-slate-200 bg-white px-6 py-8 shadow-[0_24px_60px_-30px_rgba(17,24,39,0.18)]" style={{ borderRadius: "32px" }}>
          <div className="mb-6 flex items-center justify-center">
            <AppLogo size="lg" showText={false} />
          </div>

          <div className="space-y-4 text-center">
            <h1 className="text-2xl font-bold text-slate-900">OTP Verification</h1>
            <p className="text-sm leading-6 text-slate-600">
              Enter the six-digit code sent to +234 803 555 0142.
            </p>
          </div>

          <div className="mt-8 space-y-5">
            <div className="border border-slate-200 bg-slate-50 p-5 shadow-sm" style={{ borderRadius: "28px" }} onClick={handleInputWrapperClick}>
              <div className="flex justify-between gap-3">
                {digits.map((digit, index) => (
                  <input
                    key={OTP_SLOT_IDS[index]}
                    ref={(el) => (inputRefs.current[index] = el)}
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    pattern="[0-9]*"
                    maxLength={1}
                    value={digit}
                    aria-label={`Digit ${index + 1}`}
                    onChange={(event) => updateDigit(index, event.target.value)}
                    onFocus={() => handleInputFocus(index)}
                    onKeyDown={(event) => handleKeyDown(index, event)}
                    onPaste={handlePaste}
                    className="h-14 w-full rounded-3xl border border-slate-200 bg-white text-center text-2xl font-semibold text-slate-900 shadow-sm outline-none transition focus:border-[#002A98] focus:ring-2 focus:ring-[#002A98]/20"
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
                onClick={() => navigate(-1)}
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
