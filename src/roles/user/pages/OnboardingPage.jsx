import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { AuthBackButton } from "../../../components/common/AuthBackButton.jsx";

const slides = [
  "Trust and accountability is our priority.",
  "Get your Order delivered to your doorstep in minutes at a lower fee rate.",
  "Move your goods to anywhere at affordable price range.",
];

export function OnboardingPage() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const isLast = useMemo(() => index === slides.length - 1, [index]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#02070f] via-[#071a3a] to-[#0b2f66] px-4 py-8">
      <section className="mx-auto flex min-h-[90vh] w-full max-w-sm flex-col rounded-[28px] border border-white/10 bg-black/20 p-6 shadow-2xl backdrop-blur">
        <div className="mb-6 flex items-center justify-between">
          <AuthBackButton fallbackTo={USER_ROUTE_PATHS.AUTH} />
          <AppLogo size="sm" showText={false} />
          <span className="h-10 w-10" aria-hidden />
        </div>

        <div className="flex flex-1 flex-col justify-between">
          <div className="space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">
              Onboarding
            </p>
            <h1 className="text-4xl font-black leading-tight text-white">
              {slides[index]}
            </h1>
            <p className="text-sm text-white/75">
              Findhaul is built for speed, trust, and transparent logistics
              execution.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {slides.map((_, dot) => (
                <span
                  key={dot}
                  className={`h-2 rounded-full transition-all ${
                    dot === index ? "w-8 bg-[var(--color-secondary)]" : "w-2 bg-white/35"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Button
              type="button"
              onClick={() => {
                if (isLast) {
                  navigate(USER_ROUTE_PATHS.AUTH);
                  return;
                }
                setIndex((prev) => prev + 1);
              }}
              className="rounded-2xl"
            >
              {isLast ? "Continue" : "Next"}
            </Button>
            <button
              type="button"
              onClick={() => navigate(USER_ROUTE_PATHS.AUTH)}
              className="w-full rounded-2xl border border-white/25 py-3 text-sm font-semibold text-white/90 transition hover:bg-white/10"
            >
              Skip
            </button>
            <p className="text-center text-xs text-white/50">
              Premium mobile logistics experience
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
