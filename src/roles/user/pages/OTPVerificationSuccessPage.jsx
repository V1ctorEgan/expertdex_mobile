import { CircleCheckBig } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { AuthBackButton } from "../../../components/common/AuthBackButton.jsx";

export function OTPVerificationSuccessPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen  py-8 bg-[url('/image/bgimage.png')] bg-cover bg-center bg-no-repeat">
      <section className="mx-auto w-full max-w-sm rounded-[28px]   ">
        <div className="mb-8 flex justify-center items-center ">
      
          <AppLogo size="lg" showText={false} />
   
        </div>

        <div className="rounded-3xl bg-white/10 p-6 text-center shadow-xl">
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
