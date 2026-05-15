import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageScaffold } from "../../../../components/ui/PageScaffold.jsx";
import { SurfaceCard } from "../../../../components/ui/SurfaceCard.jsx";
import { ProfileHeader } from "../../components/profile/ProfileHeader.jsx";
import { ProfileInput } from "../../components/profile/ProfileInput.jsx";
import { PrimaryButton } from "../../../../components/ui/PrimaryButton.jsx";
import { USER_ROUTE_PATHS } from "../../../../constants/appRoutes.js";
import { fetchUserProfile } from "../../../../services/user/userProfileService.js";

export function PersonalInfo() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    phone: "",
    emergency: "",
    receiveUpdates: true,
    receiveOffers: true,
    language: "English",
  });
  const [profileName, setProfileName] = useState("User Profile");

  useEffect(() => {
    let active = true;
    fetchUserProfile().then((data) => {
      if (!active) return;
      setProfileName(data.fullName || "Thomas Ekemini");
      setForm((prev) => ({
        ...prev,
        email: data.email || "ekemini@gmail.com",
        phone: data.phone || "09018122353",
        emergency: data.emergencyNumber || "09018148959",
      }));
    });
    return () => {
      active = false;
    };
  }, []);

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <PageScaffold title="Personal Info">
      <div className="space-y-4 pb-24">
        <button
          type="button"
          onClick={() => navigate(USER_ROUTE_PATHS.PROFILE)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#002A98]"
        >
          ‹ Back
        </button>

        <ProfileHeader
          name={profileName}
          subtitle="Personal contact details"
          onEdit={() => navigate(USER_ROUTE_PATHS.PROFILE_EDIT)}
        />

        <SurfaceCard className="space-y-4">
          <ProfileInput
            id="email"
            label="Email Address"
            type="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
          />
          <ProfileInput
            id="phone"
            label="Phone Number"
            inputMode="tel"
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
          />
          <ProfileInput
            id="emergency"
            label="Emergency Number"
            inputMode="tel"
            value={form.emergency}
            onChange={(event) => updateField("emergency", event.target.value)}
          />
        </SurfaceCard>

        <SurfaceCard className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-slate-900">Notification settings</p>
            <label className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-slate-900">Receive updates about drivers arrival and trips</p>
              </div>
              <input
                type="checkbox"
                checked={form.receiveUpdates}
                onChange={(event) => updateField("receiveUpdates", event.target.checked)}
                className="h-5 w-5 rounded border-slate-300 text-[#002A98] focus:ring-[#002A98]"
              />
            </label>
            <label className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-slate-900">Receive special offers and platform news</p>
              </div>
              <input
                type="checkbox"
                checked={form.receiveOffers}
                onChange={(event) => updateField("receiveOffers", event.target.checked)}
                className="h-5 w-5 rounded border-slate-300 text-[#002A98] focus:ring-[#002A98]"
              />
            </label>
          </div>
        </SurfaceCard>

        <SurfaceCard className="space-y-3">
          <p className="text-sm font-semibold text-slate-900">Language</p>
          <select
            value={form.language}
            onChange={(event) => updateField("language", event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none focus:border-[#002A98]"
          >
            <option>English</option>
            <option>French</option>
            <option>Spanish</option>
          </select>
        </SurfaceCard>
      </div>
      <div className="sticky bottom-0 left-0 z-10 bg-white pb-4 pt-3">
        <div className="mx-auto max-w-md px-0">
          <PrimaryButton
            type="button"
            onClick={() => {
              console.log("Updated personal info", form);
            }}
          >
            Save Changes
          </PrimaryButton>
        </div>
      </div>
    </PageScaffold>
  );
}
