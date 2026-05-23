import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "../../../components/common/Input.jsx";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { GhostButton } from "../../../components/ui/GhostButton.jsx";
import { DRIVER_ROUTE_PATHS } from "../../../constants/appRoutes.js";

export function DriverLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const canSubmit = form.email.trim() && form.password.trim();

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Driver login submit", form);
    navigate(`${DRIVER_ROUTE_PATHS.OTP_VERIFICATION}?flow=login`);
  };

  return (
    <div className="min-h-screen bg-(--color-background) px-4 py-6">
      <div className="mx-auto flex min-h-screen max-w-md flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center justify-center">
            <AppLogo size="lg" showText={false} />
          </div>

          <div className="rounded-4xl border border-(--color-border) bg-white p-6 shadow-sm">
            <div className="space-y-3 text-center">
              <h1 className="text-2xl font-bold text-(--color-text-primary)">Driver login</h1>
              <p className="text-sm leading-6 text-(--color-text-secondary)">
                Access your Findhaul driver workspace.
              </p>
            </div>

            <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
              <Input
                label="Email Address"
                type="email"
                required
                value={form.email}
                onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                placeholder="name@company.com"
              />
              <Input
                label="Password"
                type="password"
                required
                value={form.password}
                onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
                placeholder="••••••••"
              />

              <PrimaryButton type="submit" disabled={!canSubmit} className="w-full rounded-3xl">
                Login
              </PrimaryButton>
            </form>
          </div>

          <div className="rounded-4xl border border-(--color-border) bg-white p-5 shadow-sm">
            <p className="text-sm text-(--color-text-secondary)">
              New to Findhaul?
            </p>
            <GhostButton
              type="button"
              className="mt-4 w-full rounded-3xl"
              onClick={() => navigate(DRIVER_ROUTE_PATHS.SIGNUP)}
            >
              Create account
            </GhostButton>
          </div>
        </div>
      </div>
    </div>
  );
}
