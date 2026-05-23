import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "../../../components/common/Input.jsx";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { DRIVER_ROUTE_PATHS } from "../../../constants/appRoutes.js";

const genderOptions = ["Male", "Female"];

export function DriverRegisterPersonal() {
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
    console.log("Driver registration personal submit", form);
    navigate(DRIVER_ROUTE_PATHS.REGISTER_VEHICLE);
  };

  return (
    <div className="min-h-screen bg-(--color-background) ">
      <div className="mx-auto max-w-md">
        <div className="rounded-4xl border border-(--color-border) bg-white p-6 shadow-sm">
          <div className="space-y-3 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-(--color-primary)">
              Step 1 of 3
            </p>
            <h1 className="text-2xl font-bold text-(--color-text-primary)">Driver information</h1>
            <p className="text-sm leading-6 text-(--color-text-secondary)">
              Add your personal details to complete the driver profile.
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
              label="Emergency Number"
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

            <PrimaryButton type="submit" disabled={!canSubmit} className="w-full rounded-3xl">
              Continue to vehicle details
            </PrimaryButton>
          </form>
        </div>
      </div>
    </div>
  );
}
