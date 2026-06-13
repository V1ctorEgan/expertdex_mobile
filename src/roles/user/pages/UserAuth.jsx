import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Building2, Truck, UserRound, ChevronLeft } from "lucide-react";
import { COMPANY_ROUTE_PATHS, USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { Input } from "../../../components/common/Input.jsx";

const roleCards = [
  {
    key: "user",
    title: "User",
    description: "Move your goods to anywhere at affordable price range",
    icon: UserRound,
  },
  {
    key: "driver",
    title: "Driver",
    description: "Make money on your terms delivering goods",
    icon: Truck,
  },
  {
    key: "company",
    title: "Company",
    description:
      "Signup as a company, add your Vehicles and scale up your business",
    icon: Building2,
  },
];

export function   UserAuth() {
  const { role } = useParams();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState(role ?? "");
  const [tab, setTab] = useState("login");

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [signupForm, setSignupForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    dateOfBirth: "",
    gender: "",
  });

  const isUserRole = selectedRole === "user";
  const isRoleRoute = Boolean(role);
  const onRoleSelectionScreen = !isRoleRoute && !selectedRole;

  function submitLogin(event) {
    event.preventDefault();
    // TODO: connect backend endpoint
    // eslint-disable-next-line no-console
    console.log(loginForm);
    navigate(USER_ROUTE_PATHS.OTP_VERIFICATION);
  }

  function submitSignup(event) {
    event.preventDefault();
    // TODO: connect backend endpoint
    // eslint-disable-next-line no-console
    console.log(signupForm);
    navigate(USER_ROUTE_PATHS.OTP_VERIFICATION);
  }

  function handleBack() {
    if (selectedRole && isRoleRoute) {
      setSelectedRole("");
    } else {
      navigate(USER_ROUTE_PATHS.SPLASH);
    }
  }

  function handleSelectRole(roleName) {
    if (roleName === "driver") {
      // Route directly to driver auth flow
      navigate("/driver/auth");
    } else if (roleName === "company") {
      navigate(COMPANY_ROUTE_PATHS.AUTH);
    } else {
      setSelectedRole(roleName);
    }
  }

  return (
   <div className="min-h-screen w-full bg-[url('/image/bgimage.png')]  bg-cover bg-center bg-no-repeat">
      {/* Main Content */}
      <div className="flex w-full flex-col  items-center px-2 sm:px-5">
        <div className="w-full max-w-md ">

          <div>



          </div>
          <AppLogo size="lg" showText={false} />

          {onRoleSelectionScreen ? (
            // Role Selection Screen
            <div className="space-y-6 bg-white/10 px-3  rounded-xl   py-2">
              <div className="space-y-2">
                <h1 className="text-center text-2xl font-black text-[var(--color-text-primary)]">
                  Welcome to Findhaul
                </h1>
                <p className="text-center text-sm text-[var(--color-text-secondary)]">
                  Choose a niche where you belong. This will help us to generate
                  feed that suit your field
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-secondary)]">
                  Select Niche
                </p>

                <div className="space-y-3">
                  {roleCards.map(({ key, title, description, icon: Icon }) => {
                    const active = selectedRole === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleSelectRole(key)}
                        className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition ${
                          active
                            ? "border-[var(--color-primary)] bg-blue-50 shadow-md"
                            : "border-[var(--color-border)] bg-white hover:bg-[var(--color-background)]"
                        }`}
                      >
                        <span
                          className={`mt-0.5 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                            active
                              ? "bg-[var(--color-primary)] text-white"
                              : "bg-[var(--color-background)] text-[var(--color-primary)]"
                          }`}
                        >
                          <Icon className="h-6 w-6" />
                        </span>
                        <span className="flex-1">
                          <span
                            className={`block text-sm font-bold ${
                              active
                                ? "text-[var(--color-primary)]"
                                : "text-[var(--color-text-primary)]"
                            }`}
                          >
                            {title}
                          </span>
                          <span
                            className={`mt-1 block text-xs ${
                              active
                                ? "text-[var(--color-primary)]/75"
                                : "text-[var(--color-text-secondary)]"
                            }`}
                          >
                            {description}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            // Authentication Screen
            <div className="space-y-6 bg-white/10 px-2  rounded-xl   py-2">
              <div className="space-y-2">
                <h1 className="text-center text-2xl font-black text-[var(--color-text-primary)]">
                  {tab === "login" ? "Welcome Back" : "Create an Account"}
                </h1>
                <p className="text-center text-sm text-[var(--color-text-secondary)]">
                  {tab === "login"
                    ? "Sign in to continue to Findhaul"
                    : "Join thousands of users using Findhaul"}
                </p>
              </div>

              {isUserRole ? (
                <>
                  {/* Tab Switcher */}
                  <div
                    className="flex justify-center gap-1 rounded-xl bg-[var(--color-background)] p-1"
                    role="tablist"
                    aria-label="Authentication mode"
                  >
                    {["login", "signup"].map((label) => {
                      const active = tab === label;
                      return (
                        <button
                          key={label}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setTab(label)}
                          className={`flex-1 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                            active
                              ? "bg-white text-[var(--color-primary)] shadow-sm"
                              : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                          }`}
                        >
                          {label === "login" ? "Login" : "Signup"}
                        </button>
                      );
                    })}
                  </div>

                  {/* Login Form */}
                  {tab === "login" ? (
                    <form className="space-y-5" onSubmit={submitLogin}>
                      <Input
                        label="E-mail Address"
                        type="email"
                        value={loginForm.email}
                        onChange={(e) =>
                          setLoginForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="name@company.com"
                      />
                      <Input
                        label="Password"
                        type="password"
                        value={loginForm.password}
                        onChange={(e) =>
                          setLoginForm((prev) => ({
                            ...prev,
                            password: e.target.value,
                          }))
                        }
                        placeholder="••••••••"
                      />
                      <Button type="submit">Login</Button>
                    </form>
                  ) : (
                    /* Signup Form */
                    <form className="space-y-5" onSubmit={submitSignup}>
                      <Input
                        label="Full Name"
                        value={signupForm.fullName}
                        onChange={(e) =>
                          setSignupForm((prev) => ({
                            ...prev,
                            fullName: e.target.value,
                          }))
                        }
                        placeholder="Adebayo Okafor"
                      />
                      <Input
                        label="E-mail Address"
                        type="email"
                        value={signupForm.email}
                        onChange={(e) =>
                          setSignupForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="adebayo@findhaul.ng"
                      />
                      <Input
                        label="Phone Number"
                        value={signupForm.phone}
                        onChange={(e) =>
                          setSignupForm((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        placeholder="+234 803 000 0000"
                      />
                      <Input
                        label="Create Password"
                        type="password"
                        value={signupForm.password}
                        onChange={(e) =>
                          setSignupForm((prev) => ({
                            ...prev,
                            password: e.target.value,
                          }))
                        }
                        placeholder="••••••••"
                      />
                      <Input
                        label="Date of Birth"
                        type="date"
                        value={signupForm.dateOfBirth}
                        onChange={(e) =>
                          setSignupForm((prev) => ({
                            ...prev,
                            dateOfBirth: e.target.value,
                          }))
                        }
                      />
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-[var(--color-text-primary)]">
                          Gender
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          {["Male", "Female"].map((gender) => (
                            <button
                              key={gender}
                              type="button"
                              onClick={() =>
                                setSignupForm((prev) => ({
                                  ...prev,
                                  gender,
                                }))
                              }
                              className={`rounded-lg border py-2.5 text-sm font-semibold transition ${
                                signupForm.gender === gender
                                  ? "border-[var(--color-primary)] bg-blue-50 text-[var(--color-primary)]"
                                  : "border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-text-secondary)]"
                              }`}
                            >
                              {gender}
                            </button>
                          ))}
                        </div>
                      </div>
                      <Button type="submit">Create Account</Button>
                    </form>
                  )}
                </>
              ) : (
                <div className="space-y-4 rounded-lg border border-[var(--color-border)] bg-blue-50 p-4">
                  <p className="text-sm font-semibold text-[var(--color-primary)]">
                    {selectedRole?.toUpperCase()} portal coming soon
                  </p>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    We're working hard on bringing the {selectedRole} experience to FINDHAUL.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedRole("")}
                    className="w-full rounded-lg bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                  >
                    Go Back
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
