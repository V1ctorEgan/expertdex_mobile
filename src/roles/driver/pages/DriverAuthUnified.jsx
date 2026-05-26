import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { Input } from "../../../components/common/Input.jsx";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { GhostButton } from "../../../components/ui/GhostButton.jsx";
import { DRIVER_ROUTE_PATHS } from "../../../constants/appRoutes.js";

const SIGNUP_STEPS = {
  PERSONAL: "personal",
  VEHICLE: "vehicle",
  DOCUMENTS: "documents",
};

/**
 * DriverAuthUnified — Unified driver auth with [Login] [Signup] tabs
 * - Fixed header with logo + subtitle
 * - Segmented tabs below logo
 * - Scrollable form section
 * - Back button + step indicators on signup
 * - Form state preservation across steps
 */
export function DriverAuthUnified() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("login"); // login | signup
  const [signupStep, setSignupStep] = useState(SIGNUP_STEPS.PERSONAL);

  // Login form state
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });

  // Signup form state (all steps merged)
  const [signupForm, setSignupForm] = useState({
    // Personal
    fullName: "",
    email: "",
    phone: "",
    emergencyNumber: "",
    dateOfBirth: "",
    gender: "",
    // Vehicle
    vehicleType: "",
    vehicleSubtype: "",
    vehicleColor: "",
    plateNumber: "",
    // Documents
    driverImage: null,
    nin: "",
    registrationFile: null,
  });

  const canSubmitLogin = loginForm.email.trim() && loginForm.password.trim();
  const canSubmitPersonal =
    signupForm.fullName.trim() &&
    signupForm.email.trim() &&
    signupForm.phone.trim() &&
    signupForm.emergencyNumber.trim() &&
    signupForm.dateOfBirth &&
    signupForm.gender;

  const canSubmitVehicle =
    signupForm.vehicleType &&
    signupForm.vehicleColor &&
    signupForm.plateNumber.trim();

  const canSubmitDocuments =
    signupForm.driverImage && signupForm.nin.length === 14 && signupForm.registrationFile;

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    console.log("Driver login submit", loginForm);
    navigate(`${DRIVER_ROUTE_PATHS.OTP_VERIFICATION}?flow=login`);
  };

  const handleSignupNext = (e) => {
    e.preventDefault();
    if (signupStep === SIGNUP_STEPS.PERSONAL) {
      setSignupStep(SIGNUP_STEPS.VEHICLE);
    } else if (signupStep === SIGNUP_STEPS.VEHICLE) {
      setSignupStep(SIGNUP_STEPS.DOCUMENTS);
    } else if (signupStep === SIGNUP_STEPS.DOCUMENTS) {
      // All steps complete, proceed to OTP
      console.log("Driver signup complete", signupForm);
      navigate(`${DRIVER_ROUTE_PATHS.OTP_VERIFICATION}?flow=signup`);
    }
  };

  const handleSignupBack = () => {
    if (signupStep === SIGNUP_STEPS.VEHICLE) {
      setSignupStep(SIGNUP_STEPS.PERSONAL);
    } else if (signupStep === SIGNUP_STEPS.DOCUMENTS) {
      setSignupStep(SIGNUP_STEPS.VEHICLE);
    }
  };

  const handleTabSwitch = (tab) => {
    setActiveTab(tab);
    // Reset signup step when switching to signup tab
    if (tab === "signup") {
      setSignupStep(SIGNUP_STEPS.PERSONAL);
    }
  };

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

  const getStepNumber = () => {
    if (signupStep === SIGNUP_STEPS.PERSONAL) return 1;
    if (signupStep === SIGNUP_STEPS.VEHICLE) return 2;
    if (signupStep === SIGNUP_STEPS.DOCUMENTS) return 3;
    return 1;
  };

  const getStepTitle = () => {
    if (signupStep === SIGNUP_STEPS.PERSONAL) return "Your Details";
    if (signupStep === SIGNUP_STEPS.VEHICLE) return "Your Vehicle";
    if (signupStep === SIGNUP_STEPS.DOCUMENTS) return "Documents";
    return "Your Details";
  };

  const getButtonText = () => {
    if (signupStep === SIGNUP_STEPS.DOCUMENTS) return "Complete Signup";
    return "Next";
  };

  const showBackButton = signupStep !== SIGNUP_STEPS.PERSONAL;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Fixed Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white px-4 py-6 border-b border-(--color-border)"
      >
        <div className="mx-auto max-w-md space-y-4">
          {/* Logo & Subtitle */}
          <div className="flex items-center justify-center">
            <AppLogo size="lg" showText={false} />
          </div>
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-bold text-(--color-text-primary)">Findhaul Driver</h1>
            <p className="text-xs text-(--color-text-secondary)">
              Get on the road and start earning
            </p>
          </div>

          {/* Segmented Tabs */}
          <div className="flex gap-2 rounded-2xl bg-slate-100 p-1">
            {[
              { id: "login", label: "Login" },
              { id: "signup", label: "Signup" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabSwitch(tab.id)}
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

      {/* Step Indicator (Signup Only) */}
      {activeTab === "signup" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="bg-white px-4 py-3 border-b border-(--color-border)"
        >
          <div className="mx-auto max-w-md flex items-center justify-between">
            <div className="text-center flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-(--color-primary)">
                Step {getStepNumber()} of 3
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Scrollable Form Content */}
      <div className="flex-1 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="px-4 py-6"
        >
          <div className="mx-auto max-w-md">
            <AnimatePresence mode="wait">
              {activeTab === "login" ? (
                <motion.form
                  key="login"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleLoginSubmit}
                  className="space-y-5 pb-8"
                >
                  <Input
                    label="Email Address"
                    type="email"
                    required
                    value={loginForm.email}
                    onChange={(e) =>
                      setLoginForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="name@company.com"
                  />
                  <Input
                    label="Password"
                    type="password"
                    required
                    value={loginForm.password}
                    onChange={(e) =>
                      setLoginForm((prev) => ({ ...prev, password: e.target.value }))
                    }
                    placeholder="••••••••"
                  />
                  <PrimaryButton
                    type="submit"
                    disabled={!canSubmitLogin}
                    className="w-full rounded-3xl"
                  >
                    Login
                  </PrimaryButton>
                </motion.form>
              ) : (
                /* Signup Forms */
                <>
                  {signupStep === SIGNUP_STEPS.PERSONAL && (
                    <motion.form
                      key="personal"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      onSubmit={handleSignupNext}
                      className="space-y-4 pb-8"
                    >
                      <p className="text-xs text-(--color-text-secondary)">
                        Tell us about yourself so we can get you set up as a FINDHAUL driver.
                      </p>

                      <Input
                        label="Full Name"
                        value={signupForm.fullName}
                        onChange={(e) =>
                          setSignupForm((prev) => ({ ...prev, fullName: e.target.value }))
                        }
                        placeholder="Adebayo Okafor"
                        required
                      />

                      <Input
                        label="Email Address"
                        type="email"
                        value={signupForm.email}
                        onChange={(e) =>
                          setSignupForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="adebayo@findhaul.ng"
                        required
                      />

                      <Input
                        label="Phone Number"
                        value={signupForm.phone}
                        onChange={(e) =>
                          setSignupForm((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        placeholder="+234 803 000 0000"
                        required
                      />

                      <Input
                        label="Emergency Contact Number"
                        value={signupForm.emergencyNumber}
                        onChange={(e) =>
                          setSignupForm((prev) => ({ ...prev, emergencyNumber: e.target.value }))
                        }
                        placeholder="+234 803 000 0000"
                        required
                      />

                      <Input
                        label="Date of Birth"
                        type="date"
                        value={signupForm.dateOfBirth}
                        onChange={(e) =>
                          setSignupForm((prev) => ({ ...prev, dateOfBirth: e.target.value }))
                        }
                        required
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
                              onClick={() => setSignupForm({ ...signupForm, gender })}
                              className={`rounded-2xl border py-3 text-sm font-semibold transition ${
                                signupForm.gender === gender
                                  ? "border-(--color-primary) bg-blue-50 text-(--color-primary)"
                                  : "border-(--color-border) text-(--color-text-secondary) hover:border-(--color-primary)"
                              }`}
                            >
                              {gender}
                            </button>
                          ))}
                        </div>
                      </div>

                      <PrimaryButton
                        type="submit"
                        disabled={!canSubmitPersonal}
                        className="w-full rounded-3xl"
                      >
                        {getButtonText()}
                      </PrimaryButton>
                    </motion.form>
                  )}

                  {signupStep === SIGNUP_STEPS.VEHICLE && (
                    <motion.form
                      key="vehicle"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      onSubmit={handleSignupNext}
                      className="space-y-4 pb-8"
                    >
                      <p className="text-xs text-(--color-text-secondary)">
                        Tell us about your vehicle so we can match you with the right jobs.
                      </p>

                      <Input
                        label="Vehicle Type"
                        value={signupForm.vehicleType}
                        onChange={(e) =>
                          setSignupForm((prev) => ({ ...prev, vehicleType: e.target.value }))
                        }
                        placeholder="e.g., Mini Van, Standard Van"
                        required
                      />

                      <Input
                        label="Vehicle Color"
                        value={signupForm.vehicleColor}
                        onChange={(e) =>
                          setSignupForm((prev) => ({ ...prev, vehicleColor: e.target.value }))
                        }
                        placeholder="e.g., White, Black"
                        required
                      />

                      <Input
                        label="Plate Number"
                        value={signupForm.plateNumber}
                        onChange={(e) =>
                          setSignupForm((prev) => ({ ...prev, plateNumber: e.target.value }))
                        }
                        placeholder="ABC-123-XY"
                        required
                      />

                      <div className="flex gap-3">
                        <GhostButton
                          type="button"
                          className="flex-1 rounded-3xl"
                          onClick={handleSignupBack}
                        >
                          <ArrowLeft className="h-4 w-4 mr-2 inline" />
                          Back
                        </GhostButton>
                        <PrimaryButton
                          type="submit"
                          disabled={!canSubmitVehicle}
                          className="flex-1 rounded-3xl"
                        >
                          {getButtonText()}
                        </PrimaryButton>
                      </div>
                    </motion.form>
                  )}

                  {signupStep === SIGNUP_STEPS.DOCUMENTS && (
                    <motion.form
                      key="documents"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      onSubmit={handleSignupNext}
                      className="space-y-4 pb-8"
                    >
                      <p className="text-xs text-(--color-text-secondary)">
                        Upload your documents to complete registration.
                      </p>

                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-(--color-text-primary)">
                          Driver Image
                        </label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            setSignupForm((prev) => ({
                              ...prev,
                              driverImage: e.target.files?.[0] || null,
                            }))
                          }
                          className="block w-full text-sm border border-(--color-border) rounded-2xl p-3 cursor-pointer"
                        />
                        <p className="text-xs text-(--color-text-secondary)">
                          High-quality photo, minimum 300x300
                        </p>
                      </div>

                      <Input
                        label="NIN"
                        value={signupForm.nin}
                        onChange={(e) =>
                          setSignupForm((prev) => ({ ...prev, nin: formatNIN(e.target.value) }))
                        }
                        placeholder="000-000-000-0"
                        inputMode="numeric"
                        required
                      />

                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-(--color-text-primary)">
                          Vehicle Registration
                        </label>
                        <input
                          type="file"
                          accept="image/*,application/pdf"
                          onChange={(e) =>
                            setSignupForm((prev) => ({
                              ...prev,
                              registrationFile: e.target.files?.[0] || null,
                            }))
                          }
                          className="block w-full text-sm border border-(--color-border) rounded-2xl p-3 cursor-pointer"
                        />
                        <p className="text-xs text-(--color-text-secondary)">
                          Upload a clear registration document
                        </p>
                      </div>

                      <div className="flex gap-3">
                        <GhostButton
                          type="button"
                          className="flex-1 rounded-3xl"
                          onClick={handleSignupBack}
                        >
                          <ArrowLeft className="h-4 w-4 mr-2 inline" />
                          Back
                        </GhostButton>
                        <PrimaryButton
                          type="submit"
                          disabled={!canSubmitDocuments}
                          className="flex-1 rounded-3xl"
                        >
                          {getButtonText()}
                        </PrimaryButton>
                      </div>
                    </motion.form>
                  )}
                </>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
