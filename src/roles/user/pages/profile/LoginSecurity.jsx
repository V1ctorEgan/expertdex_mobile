import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageScaffold } from "../../../../components/ui/PageScaffold.jsx";
import { SurfaceCard } from "../../../../components/ui/SurfaceCard.jsx";
import { PrimaryButton } from "../../../../components/ui/PrimaryButton.jsx";
import { USER_ROUTE_PATHS } from "../../../../constants/appRoutes.js";

export function LoginSecurity() {
  const navigate = useNavigate();
  const [biometric, setBiometric] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);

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
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">Change Password</p>
              <p className="text-sm text-slate-500">Update your secure login passphrase.</p>
            </div>
            <button
              type="button"
              onClick={() => console.log("Change password clicked")}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-[#002A98]"
            >
              Change
            </button>
          </div>
        </SurfaceCard>

        {/* <SurfaceCard className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-slate-900">Email verification status</p>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-700">
              Verified - you can use email recovery.
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-semibold text-slate-900">Phone verification status</p>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-700">
              Verified - SMS alerts are enabled.
            </div>
          </div>
        </SurfaceCard> */}

        {/* added in future engineer i guess  */}

        {/* <SurfaceCard className="space-y-4">
          <label className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">Biometric Login</p>
              <p className="text-sm text-slate-500">Allow fingerprint or face login on this device.</p>
            </div>
            <input
              type="checkbox"
              checked={biometric}
              onChange={(event) => setBiometric(event.target.checked)}
              className="h-5 w-5 rounded border-slate-300 text-[#002A98] focus:ring-[#002A98]"
            />
          </label>
          <label className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">Two-factor Authentication</p>
              <p className="text-sm text-slate-500">Additional verification when signing in.</p>
            </div>
            <input
              type="checkbox"
              checked={twoFactor}
              onChange={(event) => setTwoFactor(event.target.checked)}
              className="h-5 w-5 rounded border-slate-300 text-[#002A98] focus:ring-[#002A98]"
            />
          </label>
        </SurfaceCard> */}
      </div>
    </PageScaffold>
  );
}
