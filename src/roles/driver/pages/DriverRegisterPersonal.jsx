import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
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
    <div className="flex min-h-screen flex-col bg-[url('/image/bgimage.png')] bg-cover  bg-no-repeat">
      {/* Fixed Header */}
        <div className="m-2">
          <button
            type="button"
            onClick={() => navigate("/driver/auth")}
            className="flex size-9 items-center text-white  border border-white/5 justify-center rounded-lg hover:bg-white/5"
          >
            <ArrowLeft className="size-6  " />
          </button>
        </div>

        <div className="bg-white/5 mb-4 mx-3 rounded-xl">


      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className=" top-0 z-20   px-4 py-4"
      >
      
        <div className="mx-auto max-w-md  text-center ">
          <AppLogo size="lg" showText={false} />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-(--color-primary)">
              Step 1 of 3
            </p>
            <h1 className="mt-2 text-2xl font-bold text-white/70">Your Details</h1>
          </div>
        </div>
      </motion.div>

      {/* Scrollable Form Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="flex-1 overflow-y-auto px-2 py-6"
      >
        <div className="mx-auto max-w-md">
          <form onSubmit={handleSubmit} className="space-y-4 pb-8">
            <p className="text-xs text-(--color-text-secondary) text-center ">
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
                        ? " bg-white/80 text-(--color-primary)"
                        : " text-(--color-text-secondary) "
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
        className="px-4 py-2"
      >
        <div className="mx-auto max-w-md space-y-4">
          <PrimaryButton
            type="submit"
            disabled={!canSubmit}
            onClick={handleSubmit}
            className="w-full rounded-3xl"
          >
            Next: Vehicle Details
          </PrimaryButton>

          <div className="rounded-4xl border border-(--color-border)/10  p-4 text-center text-sm text-(--color-text-secondary)">
            <p>or continue with</p>
            <button
              type="button"
              className="mt-3 inline-flex items-center justify-center rounded-3xl border border-(--color-border) bg-white/10 px-4 py-3 text-sm font-semibold text-(--color-text-primary) transition hover:bg-slate-100"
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
        </div>
      </motion.div>

        </div>
    </div>
  );
}
