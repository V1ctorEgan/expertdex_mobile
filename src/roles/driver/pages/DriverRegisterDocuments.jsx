import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Input } from "../../../components/common/Input.jsx";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { DriverUploadField } from "../auth/components/DriverUploadField.jsx";
import { DRIVER_ROUTE_PATHS } from "../../../constants/appRoutes.js";

const formatNIN = (value) => {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  const parts = [
    digits.slice(0, 3),
    digits.slice(3, 6),
    digits.slice(6, 9),
    digits.slice(9, 11),
  ].filter(Boolean);
  return parts.join("-");
};

export function DriverRegisterDocuments() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    driverImage: null,
    nin: "",
    registrationFile: null,
  });

  const canSubmit = form.driverImage && form.nin.length === 14 && form.registrationFile;

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Driver documents submitted:", {
      driverImage: form.driverImage,
      nin: form.nin,
      registrationFile: form.registrationFile,
    });
    navigate(DRIVER_ROUTE_PATHS.OTP_VERIFICATION);
  };

  return (
    <div className="min-h-screen bg-(--color-background) px-4 py-6">
      <div className="mx-auto max-w-md">
        <button
          type="button"
          onClick={() => navigate(DRIVER_ROUTE_PATHS.REGISTER_VEHICLE)}
          className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-(--color-background) mb-4"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="rounded-4xl border border-(--color-border) bg-white p-6 shadow-sm">
          <div className="space-y-3 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-(--color-primary)">
              Step 3 of 5
            </p>
            <h1 className="text-2xl font-bold text-(--color-text-primary)">Documents</h1>
            <p className="text-sm leading-6 text-(--color-text-secondary)">
              Upload your driver license, NIN, and vehicle registration to proceed.
            </p>
          </div>

          <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
            <DriverUploadField
              label="Driver Image Upload"
              accept="image/*"
              hint="High-quality photo, minimum 300x300."
              file={form.driverImage}
              onFileChange={(file) => setForm((prev) => ({ ...prev, driverImage: file }))}
              required
            />

            <Input
              label="NIN"
              required
              value={form.nin}
              onChange={(event) => setForm((prev) => ({ ...prev, nin: formatNIN(event.target.value) }))}
              placeholder="000-000-000-0"
              inputMode="numeric"
            />

            <DriverUploadField
              label="Vehicle Registration Upload"
              accept="image/*,application/pdf"
              hint="Upload a clear registration document."
              file={form.registrationFile}
              onFileChange={(file) => setForm((prev) => ({ ...prev, registrationFile: file }))}
              required
            />

            <PrimaryButton type="submit" disabled={!canSubmit} className="w-full rounded-3xl">
              Next: Verify Phone
            </PrimaryButton>

            <div className="mt-6 rounded-4xl border border-(--color-border) bg-white p-4 text-center text-sm text-(--color-text-secondary)">
              <p>or continue with</p>
              <button
                type="button"
                className="mt-3 inline-flex items-center justify-center rounded-3xl border border-(--color-border) px-4 py-3 text-sm font-semibold text-(--color-text-primary) transition hover:bg-slate-100"
                onClick={() => console.log("Continue with Google")}
              >
                Continue with Google
              </button>
              <div className="mt-4">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => navigate("/driver/auth")}
                  className="font-semibold text-(--color-primary) hover:underline"
                >
                  Login
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
