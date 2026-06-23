import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageScaffold } from "../../../../components/ui/PageScaffold.jsx";
import { SurfaceCard } from "../../../../components/ui/SurfaceCard.jsx";
import { PrimaryButton } from "../../../../components/ui/PrimaryButton.jsx";
import { AppTextField } from "../../../../components/ui/AppTextField.jsx";
import { USER_ROUTE_PATHS } from "../../../../constants/appRoutes.js";

export function LoginSecurity() {
  const navigate = useNavigate();
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordError, setPasswordError] = useState("");

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setPasswordError("");
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError("New passwords don't match");
      return;
    }
    
    if (passwordForm.newPassword.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      return;
    }
    
    console.log("Password changed successfully");
    setShowChangePassword(false);
    setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
  };

  return (
    <PageScaffold title="Login & Security">
      <div className="space-y-4 pb-24">
        <button
          type="button"
          onClick={() => navigate(USER_ROUTE_PATHS.PROFILE)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#002A98]"
        >
          ‹ Back
        </button>

        <SurfaceCard className="space-y-4">
          {!showChangePassword ? (
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">Change Password</p>
                <p className="text-sm text-slate-500">Update your secure login passphrase.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowChangePassword(true)}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-[#002A98]"
              >
                Change
              </button>
            </div>
          ) : (
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <AppTextField
                id="currentPassword"
                label="Current Password"
                type="password"
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm(p => ({ ...p, currentPassword: e.target.value }))}
              />
              <AppTextField
                id="newPassword"
                label="New Password"
                type="password"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm(p => ({ ...p, newPassword: e.target.value }))}
              />
              <AppTextField
                id="confirmPassword"
                label="Confirm New Password"
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm(p => ({ ...p, confirmPassword: e.target.value }))}
              />
              {passwordError && <p className="text-sm text-red-600">{passwordError}</p>}
              <div className="flex gap-3">
                <PrimaryButton type="submit" className="flex-1">
                  Save New Password
                </PrimaryButton>
                <button
                  type="button"
                  onClick={() => {
                    setShowChangePassword(false);
                    setPasswordError("");
                  }}
                  className="flex-1 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </SurfaceCard>
      </div>
    </PageScaffold>
  );
}
