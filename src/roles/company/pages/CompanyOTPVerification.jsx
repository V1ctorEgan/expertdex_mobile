import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { Button } from "../../../components/common/Button.jsx";
import { Input } from "../../../components/common/Input.jsx";
import { COMPANY_ROUTE_PATHS } from "../../../constants/appRoutes.js";

export function CompanyOTPVerification() {
  const navigate = useNavigate();
  const [code, setCode] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate(COMPANY_ROUTE_PATHS.DASHBOARD);
  };

  return (
    <div className="min-h-screen bg-(--color-background) px-4 py-6">
      <div className="mx-auto max-w-md space-y-6">
        <button
          type="button"
          onClick={() => navigate(COMPANY_ROUTE_PATHS.AUTH)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-(--color-text-primary)"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to login
        </button>

        <div className="rounded-4xl border border-(--color-border) bg-white p-6 shadow-sm">
          <div className="space-y-3 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-(--color-primary)">OTP verification</p>
            <h1 className="text-2xl font-bold text-(--color-text-primary)">Verify your code</h1>
            <p className="text-sm text-(--color-text-secondary)">Enter the one-time code sent to your company email.</p>
          </div>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <Input
              label="Verification code"
              value={code}
              onChange={(event) => setCode(event.target.value)}
              placeholder="123456"
            />
            <Button type="submit" disabled={!code.trim()} className="w-full">Verify</Button>
          </form>
        </div>
      </div>
    </div>
  );
}
