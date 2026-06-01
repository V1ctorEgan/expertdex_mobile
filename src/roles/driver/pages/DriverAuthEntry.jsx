import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { Input } from "../../../components/common/Input.jsx";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { DRIVER_ROUTE_PATHS, USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";

export function DriverAuthEntry() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("login");
  const [form, setForm] = useState({ email: "", password: "" });

  const canSubmit = form.email.trim() && form.password.trim();

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Driver login submit", form);
    navigate(`${DRIVER_ROUTE_PATHS.OTP_VERIFICATION}?flow=login`);
  };

  const handleTabClick = (tab) => {
    if (tab === "signup") {
      navigate(DRIVER_ROUTE_PATHS.REGISTER_PERSONAL);
      return;
    }

    setActiveTab("login");
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white px-4 py-6 border-b border-(--color-border)"
      >
        <div className="mx-auto max-w-md space-y-4">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate(USER_ROUTE_PATHS.LOGIN)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-(--color-border) text-(--color-text-primary) transition hover:bg-(--color-background)"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div className="flex-1 flex items-center justify-center">
              <AppLogo size="lg" showText={false} />
            </div>
            <div className="w-10" />
          </div>
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-bold text-(--color-text-primary)">Findhaul Driver</h1>
            <p className="text-xs text-(--color-text-secondary)">Access your driver account or create a new one.</p>
          </div>

          <div className="flex gap-2 rounded-2xl bg-slate-100 p-1">
            {[
              { id: "login", label: "Login" },
              { id: "signup", label: "Signup" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabClick(tab.id)}
                className={`flex-1 rounded-xl py-2 px-3 text-sm font-semibold transition ${
                  activeTab === tab.id
                    ? "bg-white text-(--color-primary) shadow-sm"
                    : "text-(--color-text-secondary) hover:text-(--color-text-primary)"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="flex-1 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="px-4 py-6"
        >
          <div className="mx-auto max-w-md">
            <motion.form
              key="login"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSubmit}
              className="space-y-5 pb-8"
            >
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
            </motion.form>

            <div className="rounded-4xl border border-(--color-border) bg-white p-5 shadow-sm">
              <div className="text-center text-sm text-(--color-text-secondary)">
                <p>or continue with</p>
                <button
                  type="button"
                  className="mt-3 inline-flex items-center justify-center rounded-3xl border border-(--color-border) px-4 py-3 text-sm font-semibold text-(--color-text-primary) transition hover:bg-slate-100"
                  onClick={() => console.log("Continue with Google")}
                >
                  Continue with Google
                </button>
              </div>

              <div className="mt-4 text-center text-sm text-(--color-text-secondary)">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => navigate(DRIVER_ROUTE_PATHS.REGISTER_PERSONAL)}
                  className="font-semibold text-(--color-primary) hover:underline"
                >
                  Signup
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
