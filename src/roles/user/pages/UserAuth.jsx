import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Phone, Lock, User } from "lucide-react";
import { branding } from "../../../constants/branding.js";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { MobileContainer } from "../../../components/common/MobileContainer.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { Input } from "../../../components/common/Input.jsx";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";

export function UserAuth() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("signin");
  const [loading, setLoading] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      navigate(USER_ROUTE_PATHS.OTP_VERIFICATION);
    }, 900);
  }

  return (
    <div className="min-h-screen">
      <div
        className="min-h-[42vh] px-4 pb-10 pt-12 sm:px-5"
        style={{
          background: `linear-gradient(155deg, ${branding.colors.primary} 0%, #0a3d8a 45%, #1565c0 100%)`,
        }}
      >
        <MobileContainer className="min-h-0" padded={false}>
          <div className="mx-auto w-full max-w-md space-y-6 text-center">
            <div className="inline-flex rounded-2xl bg-white/10 p-4 ring-1 ring-white/25 backdrop-blur-sm">
              <AppLogo size="md" showText={false} />
            </div>
            <div className="space-y-2 text-left text-white">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                Welcome
              </p>
              <h1 className="text-2xl font-bold leading-tight tracking-tight">
                Move freight across Nigeria with confidence
              </h1>
              <p className="text-sm font-medium leading-relaxed text-white/85">
                {branding.tagline}. Secure access, live milestones, and
                settlement you can trace.
              </p>
            </div>
          </div>
        </MobileContainer>
      </div>

      <MobileContainer className="-mt-8 pb-10" padded>
        <SurfaceCard className="space-y-6 shadow-[var(--shadow-card)]" padding="p-6">
          <div
            className="flex rounded-xl p-1"
            style={{ backgroundColor: branding.colors.background }}
            role="tablist"
            aria-label="Authentication mode"
          >
            {[
              { id: "signin", label: "Sign in" },
              { id: "signup", label: "Create account" },
            ].map(({ id, label }) => {
              const active = mode === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(id)}
                  className="relative flex-1 rounded-lg py-2.5 text-sm font-bold transition"
                  style={{
                    backgroundColor: active
                      ? branding.colors.surface
                      : "transparent",
                    color: active
                      ? branding.colors.primary
                      : branding.colors.textSecondary,
                    boxShadow: active
                      ? "0 4px 14px -4px rgba(13,71,161,0.25)"
                      : undefined,
                  }}
                >
                  {label}
                  {active && (
                    <span
                      className="absolute bottom-1 left-1/2 h-0.5 w-10 -translate-x-1/2 rounded-full"
                      style={{ backgroundColor: branding.colors.secondary }}
                      aria-hidden
                    />
                  )}
                </button>
              );
            })}
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {mode === "signup" && (
              <Input
                id="auth-full-name"
                name="fullName"
                label="Full name"
                autoComplete="name"
                placeholder="e.g. Chioma Okafor"
                leftIcon={User}
              />
            )}
            <Input
              id="auth-phone"
              name="phone"
              label="Mobile number"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+234 803 000 0000"
              leftIcon={Phone}
            />
            <Input
              id="auth-password"
              name="password"
              label="Password"
              type="password"
              autoComplete={
                mode === "signin" ? "current-password" : "new-password"
              }
              placeholder="••••••••"
              leftIcon={Lock}
            />
            <Button type="submit" variant="primary" loading={loading}>
              {mode === "signin" ? "Continue" : "Create account & continue"}
            </Button>
          </form>

          <p className="text-center text-xs font-medium text-[var(--color-text-secondary)]">
            By continuing you agree to Findhaul&apos;s operational notices for
            active loads and payouts.
          </p>

          <Link
            to={USER_ROUTE_PATHS.ONBOARDING}
            className="block text-center text-sm font-bold text-[var(--color-primary)]"
          >
            See how Findhaul works →
          </Link>
        </SurfaceCard>
      </MobileContainer>
    </div>
  );
}
