import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export function SplashPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      navigate(USER_ROUTE_PATHS.AUTH);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center  w-full bg-[url('/image/bgimage.png')] bg-cover  bg-no-repeat px-4">
      <div className="flex flex-col items-center justify-center space-y-8">
        <div className="animate-findhaul-logo">
          <AppLogo size="lg" showText={false} />
 
        </div>
        <div className="space-y-3 text-center">

                     <div style={{ width: '300px', height: '300px' }}>
      <DotLottieReact 
        src="/lottie/splashloading.json" 
        loop 
        autoplay 
      />
    </div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--color-text-secondary)]">
            FINDHAUL
          </p>
          <p className="text-xl font-bold leading-snug text-white/20">
          {/* <p className="text-xl font-bold leading-snug text-[var(--color-text-primary)]"> */}
            Smart Logistics & Truck Booking
          </p>
        </div>
        <div className="h-1 w-40 overflow-hidden rounded-full bg-[var(--color-border)]">
          <div className="h-full w-full animate-findhaul-bar rounded-full" />
        </div>
      </div>
    </div>
  );
}
