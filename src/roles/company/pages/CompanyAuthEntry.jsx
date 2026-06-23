import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ChevronLeft } from "lucide-react";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { Input } from "../../../components/common/Input.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { COMPANY_ROUTE_PATHS } from "../../../constants/appRoutes.js";

export function CompanyAuthEntry() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const canSubmit = form.email.trim() && form.password.trim();

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Company login payload:", form);
    navigate(COMPANY_ROUTE_PATHS.DASHBOARD);
  };

  return (
    <div className="min-h-screen bg-[url('/image/bgimage.png')] bg-cover  bg-no-repeat ">
     
      <div className="px-4 py-6">
           <button
                type="button"
                onClick={() => navigate(DRIVER_ROUTE_PATHS.REGISTER_PERSONAL)}
                className="flex   text-white   size-9 border border-white/10 items-center justify-center rounded-lg hover:bg-white/5 mb-3"
              >
                <ArrowLeft className="size-5  "  />
              </button>
        <div className="mx-auto max-w-md space-y-6">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-(--color-text-primary)"
          >
            <ChevronLeft className="h-4 w-4" />
            Back
          </button>

          <div className="flex flex-col items-center gap-3 rounded-xl  bg-white/5 p-6 shadow-sm">
            <AppLogo size="lg" showText={false} />
            <div className="text-center">
              <h1 className="text-2xl font-bold text-white/70">Company login</h1>
              <p className="mt-2 text-sm text-(--color-text-secondary)">
                Sign in to manage your enterprise fleet and driver operations.
              </p>
            </div>
            <form className="w-full space-y-4" onSubmit={handleSubmit}>
              <Input
                label="Email Address"
                type="email"
                value={form.email}
                onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                placeholder="name@company.com"
                className=""
              />
              <Input
                label="Password"
                type="password"
                value={form.password}
                onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
                placeholder="••••••••"
              />
              <Button type="submit" disabled={!canSubmit} className="w-full">
                Login
              </Button>
            </form>
          </div>

          <div className="rounded-4xl  bg-white/10 p-5 text-center shadow-sm">
            <button
              type="button"
              className="inline-flex w-full items-center justify-center gap-2 rounded-3xl border border-(--color-border) bg-white/20 px-4 py-3 text-sm font-semibold text-(--color-text-primary) transition hover:bg-slate-100"
              onClick={() => console.log("Continue with Google")}
            >
              Continue with Google
            </button>

            <div className="mt-4 text-sm text-(--color-text-secondary)">
              New enterprise?{' '}
              <button
                type="button"
                onClick={() => navigate(COMPANY_ROUTE_PATHS.REGISTER)}
                className="font-semibold text-(--color-primary) hover:underline"
              >
                Create account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
