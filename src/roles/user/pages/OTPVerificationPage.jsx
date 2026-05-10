import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { GhostButton } from "../../../components/ui/GhostButton.jsx";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";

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
    <PageScaffold
      title="Verify your phone"
      subtitle="Enter the six-digit code sent to +234 803 555 0142. We use this to secure dispatch updates and payout confirmations."
    >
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
            className="h-12 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-center text-lg font-bold text-[var(--color-text-primary)] shadow-inner outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/25"
          />
        ))}
      </div>
      <PrimaryButton
        type="button"
        disabled={!codeComplete}
        onClick={() => navigate(USER_ROUTE_PATHS.DASHBOARD)}
      >
        Verify and continue
      </PrimaryButton>
      <GhostButton type="button" onClick={() => navigate(-1)}>
        Resend code
      </GhostButton>
    </PageScaffold>
  );
}
