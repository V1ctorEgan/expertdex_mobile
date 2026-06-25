import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { markJustPaid } from "../services/ride/rideService.js";

const STEPS = [
   "Verifying payment…",
  "Securing your booking…",
  "Connecting to drivers nearby…",
];

export function PaymentSuccess() {
  const navigate = useNavigate();
  const [stepIndex, setStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stepTimer = setInterval(() => {
      setStepIndex((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 900);

    const progressTimer = setInterval(() => {
      setProgress((prev) => Math.min(prev + 4, 100));
    }, 120);

    const redirectTimer = setTimeout(() => {
      markJustPaid("60,000");
      navigate(USER_ROUTE_PATHS.DASHBOARD, { replace: true });
    }, 3200);

    return () => {
      clearInterval(stepTimer);
      clearInterval(progressTimer);
      clearTimeout(redirectTimer);
    };
  }, [navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F8FA] px-6">
      <div className="w-full max-w-sm rounded-3xl border border-[#E5E7EB] bg-white p-8 text-center shadow-sm">
        <div className="relative mx-auto mb-6 h-20 w-20">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#002A98]/20" />
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#002A98]/10">
            <span className="h-10 w-10 animate-spin rounded-full border-[3px] border-[#002A98] border-t-transparent" />
          </span>
        </div>

        <h2 className="text-xl font-bold text-[#111827]">Processing payment</h2>
        <p className="mt-2 text-sm text-[#6B7280]">{STEPS[stepIndex]}</p>

        <div className="mt-6 h-2 overflow-hidden rounded-full bg-[#E5E7EB]">
          <div
            className="h-full rounded-full bg-[#002A98] transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-4 text-xs text-[#6B7280]">
          Amount: <span className="font-semibold text-[#111827]">₦60,000</span>
        </p>
      </div>
    </div>
  );
}

export default PaymentSuccess;
