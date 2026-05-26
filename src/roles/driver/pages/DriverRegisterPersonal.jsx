import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { Input } from "../../../components/common/Input.jsx";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { DRIVER_ROUTE_PATHS } from "../../../constants/appRoutes.js";

/**
 * DriverRegisterPersonal — First auth step with fixed header + scrollable form.
 */
export function DriverRegisterPersonal() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    emergencyNumber: "",
    dateOfBirth: "",
    gender: "",
  });

  const canSubmit =
    form.fullName.trim() &&
    form.email.trim() &&
    form.phone.trim() &&
    form.emergencyNumber.trim() &&
    form.dateOfBirth &&
    form.gender;

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Driver personal details submitted:", form);
    navigate(DRIVER_ROUTE_PATHS.REGISTER_VEHICLE);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Fixed Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="sticky top-0 z-20 border-b border-(--color-border) bg-white px-4 py-6"
      >
        <div className="mx-auto max-w-md space-y-3 text-center">
          <AppLogo size="sm" showText={false} />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-(--color-primary)">
              Step 1 of 5
            </p>
            <h1 className="mt-2 text-2xl font-bold text-(--color-text-primary)">Your Details</h1>
          </div>
        </div>
      </motion.div>

      {/* Scrollable Form Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="flex-1 overflow-y-auto px-4 py-6"
      >
        <div className="mx-auto max-w-md">
          <form onSubmit={handleSubmit} className="space-y-4 pb-8">
            <p className="text-xs text-(--color-text-secondary)">
              Tell us about yourself so we can get you set up as a FINDHAUL driver.
            </p>

            <Input
              label="Full Name"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              placeholder="Adebayo Okafor"
            />

            <Input
              label="Email Address"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="adebayo@findhaul.ng"
            />

            <Input
              label="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+234 803 000 0000"
            />

            <Input
              label="Emergency Contact Number"
              value={form.emergencyNumber}
              onChange={(e) => setForm({ ...form, emergencyNumber: e.target.value })}
              placeholder="+234 803 000 0000"
            />

            <Input
              label="Date of Birth"
              type="date"
              value={form.dateOfBirth}
              onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
            />

            {/* Gender Selection */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-(--color-text-primary)">
                Gender
              </label>
              <div className="grid grid-cols-2 gap-3">
                {["Male", "Female"].map((gender) => (
                  <button
                    key={gender}
                    type="button"
                    onClick={() => setForm({ ...form, gender })}
                    className={`rounded-2xl border py-3 text-sm font-semibold transition ${
                      form.gender === gender
                        ? "border-(--color-primary) bg-blue-50 text-(--color-primary)"
                        : "border-(--color-border) text-(--color-text-secondary) hover:border-(--color-primary)"
                    }`}
                  >
                    {gender}
                  </button>
                ))}
              </div>
            </div>
          </form>
        </div>
      </motion.div>

      {/* Fixed CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.15 }}
        className="sticky bottom-0 border-t border-(--color-border) bg-white px-4 py-4"
      >
        <div className="mx-auto max-w-md">
          <PrimaryButton
            type="submit"
            disabled={!canSubmit}
            onClick={handleSubmit}
            className="w-full rounded-3xl"
          >
            Next: Vehicle Details
          </PrimaryButton>
        </div>
      </motion.div>
    </div>
  );
}
