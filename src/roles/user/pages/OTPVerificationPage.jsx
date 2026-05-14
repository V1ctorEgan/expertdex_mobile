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
    <div className="min-h-screen bg-white px-5 py-6">
      <div className="mx-auto w-full max-w-md">
        {/* Header */}
        <div className="mb-6 flex items-center  justify-center">
      
          <AppLogo size="lg" showText={false} />
    
        </div>

        {/* Content */}
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-center text-gray-900">OTP Verification</h1>
            <p className="mt-2 text-center text-sm text-gray-600">
              Enter the six-digit code sent to +234 803 555 0142.
            </p>
          </div>

          {/* OTP Input Fields */}
          <div className="space-y-4">
            <div className="flex justify-between gap-2">
              {digits.map((digit, index) => (
                <input
                  key={OTP_SLOT_IDS[index]}
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={1}
                  value={digit}
                  aria-label={`Digit ${index + 1}`}
                  onChange={(event) => updateDigit(index, event.target.value)}
                  className="h-12 w-full rounded-2xl border border-gray-200 bg-white text-center text-lg font-bold text-gray-900 shadow-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/25"
                />
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            <PrimaryButton
              type="button"
              className="w-full rounded-2xl"
              disabled={!codeComplete}
              onClick={() => navigate(USER_ROUTE_PATHS.OTP_SUCCESS)}
            >
              Verify
            </PrimaryButton>
            <GhostButton
              type="button"
              className="w-full rounded-2xl"
              onClick={() => navigate(-1)}
            >
              Resend code
            </GhostButton>
          </div>
        </div>
      </div>
    </div>
  );
}
