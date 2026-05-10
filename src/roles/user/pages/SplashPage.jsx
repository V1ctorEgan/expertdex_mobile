import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { branding } from "../../../constants/branding.js";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { MobileContainer } from "../../../components/common/MobileContainer.jsx";

export function SplashPage() {
  const navigate = useNavigate();
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setBooting(false), 1600);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{
        background: `linear-gradient(165deg, ${branding.colors.primary} 0%, #0a3d8a 38%, #e3f2fd 38%, ${branding.colors.background} 100%)`,
      }}
    >
      <MobileContainer className="flex flex-1 flex-col" padded>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-between py-12">
          <div className="flex flex-1 flex-col items-center justify-center space-y-8 pt-4">
            <div className="w-full space-y-6 text-center">
              <AppLogo size="lg" showText={false} />
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--color-primary)]">
                  {branding.appName}
                </p>
                <p className="px-2 text-lg font-bold leading-snug text-[var(--color-text-primary)]">
                  {branding.tagline}
                </p>
                <p className="mx-auto max-w-xs text-sm font-medium leading-relaxed text-[var(--color-text-secondary)]">
                  Book verified trucks, track every milestone, and reconcile
                  payouts—built for Nigerian shippers and growing fleets.
                </p>
              </div>
            </div>
            <div
              className="h-1 w-40 overflow-hidden rounded-full bg-white/50"
              aria-hidden
            >
              <div
                className={`h-full w-full rounded-full ${booting ? "animate-findhaul-bar" : ""}`}
                style={{
                  transform: booting ? undefined : "scaleX(1)",
                  backgroundColor: branding.colors.secondary,
                }}
              />
            </div>
          </div>

          <div className="space-y-3 pt-6">
            <Button
              type="button"
              variant="primary"
              onClick={() => navigate(USER_ROUTE_PATHS.AUTH)}
            >
              Get started
            </Button>
            <button
              type="button"
              onClick={() => navigate(USER_ROUTE_PATHS.AUTH)}
              className="w-full py-2 text-center text-sm font-bold text-[var(--color-primary)]"
            >
              Skip intro
            </button>
            <p className="text-center text-xs font-medium text-[var(--color-text-secondary)]">
              Trusted logistics UX · Encrypted sign-in · WAT support hours
            </p>
          </div>
        </div>
      </MobileContainer>
    </div>
  );
}
