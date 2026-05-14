import { CircleCheckBig } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { AuthBackButton } from "../../../components/common/AuthBackButton.jsx";

export function OTPVerificationSuccessPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#02070f] via-[#071a3a] to-[#0b2f66] px-4 py-8">
      <section className="mx-auto w-full max-w-sm rounded-[28px] border border-white/10 bg-black/20 p-6 shadow-2xl backdrop-blur">
        <div className="mb-8 flex items-center justify-between">
          <AuthBackButton fallbackTo={USER_ROUTE_PATHS.AUTH} />
          <AppLogo size="sm" showText={false} />
          <span className="h-10 w-10" aria-hidden />
        </div>

        <div className="rounded-3xl bg-white p-6 text-center shadow-xl">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
            <CircleCheckBig className="h-11 w-11 text-emerald-600" />
          </div>

          <h1 className="text-2xl font-black text-slate-900">
            Verification Successful
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Your account has been successfully verified
          </p>

          <Button
            type="button"
            className="mt-6 rounded-2xl"
            onClick={() => navigate(USER_ROUTE_PATHS.DASHBOARD)}
          >
            Continue
          </Button>
        </div>
      </section>
    </div>
  );
}
