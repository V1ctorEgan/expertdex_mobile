import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DRIVER_ROUTE_PATHS } from "../../../constants/appRoutes.js";

export function DriverAuthProcessing() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate(DRIVER_ROUTE_PATHS.DASHBOARD);
    }, 2800);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('/image/bgimage.png')] bg-cover  bg-no-repeat px-4 py-6">
      <div className="mx-auto w-full max-w-sm rounded-4xl border border-(--color-border) bg-white p-8 text-center shadow-sm">
        <div className="mb-6 flex items-center justify-center">
          <div className="h-14 w-14 rounded-full border-4 border-(--color-primary) border-t-transparent bg-white/10 animate-spin" />
        </div>
        <h1 className="text-2xl font-bold text-(--color-text-primary)">Authenticating</h1>
        <p className="mt-3 text-sm leading-6 text-(--color-text-secondary)">
          Please wait while we verify your account.
        </p>
        <p className="mt-4 text-xs text-(--color-text-secondary)">
          Validating driver credentials...
        </p>
      </div>
    </div>
  );
}
