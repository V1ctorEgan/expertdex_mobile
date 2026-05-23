import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "../../../components/common/Input.jsx";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { GhostButton } from "../../../components/ui/GhostButton.jsx";
import { DRIVER_ROUTE_PATHS } from "../../../constants/appRoutes.js";

const genderOptions = ["Male", "Female"];

export function DriverSignup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    emergencyNumber: "",
    dateOfBirth: "",
    gender: "",
    ownsCar: "yes",
  });

  const canSubmit =
    form.fullName.trim() &&
    form.email.trim() &&
    form.phone.trim() &&
    form.emergencyNumber.trim() &&
    form.dateOfBirth;

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Driver signup submit", form);
    navigate(`${DRIVER_ROUTE_PATHS.OTP_VERIFICATION}?flow=signup`);
  };

  return (
    <div className="min-h-screen bg-(--color-background) px-4 pb-32 pt-6">
      <div className="mx-auto max-w-md">
        <div className="flex items-center justify-center">
          <AppLogo size="lg" showText={false} />
        </div>

        <div className="mt-6 rounded-4xl border border-(--color-border) bg-white p-6 shadow-sm">
          <div className="space-y-3 text-center">
            <h1 className="text-2xl font-bold text-(--color-text-primary)">Welcome to Findhaul</h1>
            <p className="text-sm leading-6 text-(--color-text-secondary)">
              Create your driver account and start hauling with confidence.
            </p>
          </div>

          <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
            <Input
              label="Full Name"
              required
              value={form.fullName}
              onChange={(event) => setForm((prev) => ({ ...prev, fullName: event.target.value }))}
              placeholder="Adebayo Okafor"
            />
            <Input
              label="Email Address"
              type="email"
              required
              value={form.email}
              onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              placeholder="adebayo@findhaul.ng"
            />
            <Input
              label="Phone Number"
              required
              value={form.phone}
              onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))}
              placeholder="+234 803 000 0000"
            />
            <Input
              label="Emergency Phone"
              required
              value={form.emergencyNumber}
              onChange={(event) => setForm((prev) => ({ ...prev, emergencyNumber: event.target.value }))}
              placeholder="+234 803 000 0000"
            />
            <Input
              label="Date of Birth"
              type="date"
              required
              value={form.dateOfBirth}
              onChange={(event) => setForm((prev) => ({ ...prev, dateOfBirth: event.target.value }))}
            />

            <div className="space-y-4">
              <div className="text-sm font-semibold text-(--color-text-primary)">Gender</div>
              <div className="grid grid-cols-2 gap-3">
                {genderOptions.map((gender) => (
                  <button
                    key={gender}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, gender }))}
                    className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                      form.gender === gender
                        ? "border-(--color-primary) bg-blue-50 text-(--color-primary)"
                        : "border-(--color-border) bg-white text-(--color-text-secondary) hover:border-(--color-text-secondary)"
                    }`}
                  >
                    {gender}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="text-sm font-semibold text-(--color-text-primary)">Do you own a car?</div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Yes", value: "yes" },
                  { label: "No", value: "no" },
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, ownsCar: option.value }))}
                    className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                      form.ownsCar === option.value
                        ? "border-(--color-primary) bg-blue-50 text-(--color-primary)"
                        : "border-(--color-border) bg-white text-(--color-text-secondary) hover:border-(--color-text-secondary)"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </form>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white/95 px-4 py-4 backdrop-blur-sm">
        <div className="mx-auto flex max-w-md flex-col gap-3">
          <PrimaryButton
            type="button"
            disabled={!canSubmit}
            onClick={handleSubmit}
            className="rounded-3xl"
          >
            Create account
          </PrimaryButton>
          <GhostButton
            type="button"
            className="rounded-3xl"
            onClick={() => console.log("Driver signup continue with Google")}
          >
            Continue with Google
          </GhostButton>
        </div>
      </div>
    </div>
  );
}
