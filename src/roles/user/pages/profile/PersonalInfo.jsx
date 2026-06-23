import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageScaffold } from "../../../../components/ui/PageScaffold.jsx";
import { SurfaceCard } from "../../../../components/ui/SurfaceCard.jsx";
import { ProfileHeader } from "../../components/profile/ProfileHeader.jsx";
import { AppTextField } from "../../../../components/ui/AppTextField.jsx";
import { PrimaryButton } from "../../../../components/ui/PrimaryButton.jsx";
import { USER_ROUTE_PATHS } from "../../../../constants/appRoutes.js";
import { fetchUserProfile, updateUserProfileDraft } from "../../../../services/user/userProfileService.js";

export function PersonalInfo() {
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [locationEnabled, setLocationEnabled] = useState(true);

  useEffect(() => {
    let active = true;
    fetchUserProfile().then((data) => {
      if (!active) return;
      setForm(data);
      setDarkMode(localStorage.getItem('expertdex:dark-mode') === 'true');
    });
    return () => {
      active = false;
    };
  }, []);

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleAvatarChange(avatarData) {
    updateField('avatar', avatarData);
  }

  const handleSave = async () => {
    await updateUserProfileDraft(form);
    navigate(USER_ROUTE_PATHS.PROFILE);
  };

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('expertdex:dark-mode', newMode);
  };

  if (!form) {
    return (
      <PageScaffold title="Personal Info">
        <p className="text-sm font-medium text-slate-500">Loading profile…</p>
      </PageScaffold>
    );
  }

  return (
    <PageScaffold title="Personal Info" subtitle="Manage your profile details and settings.">
      <div className="space-y-4 pb-24">
        <button
          type="button"
          onClick={() => navigate(USER_ROUTE_PATHS.PROFILE)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#002A98]"
        >
          ‹ Back
        </button>

        <ProfileHeader
          name={form.fullName || "Thomas Ekemini"}
          subtitle="Personal contact details"
          avatar={form.avatar}
          onAvatarChange={handleAvatarChange}
        />

        <SurfaceCard className="space-y-4">
          <AppTextField
            id="fullName"
            label="Full name"
            value={form.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
          />
          <AppTextField
            id="title"
            label="Title"
            value={form.title}
            onChange={(event) => updateField("title", event.target.value)}
          />
          <AppTextField
            id="company"
            label="Company"
            value={form.company}
            onChange={(event) => updateField("company", event.target.value)}
          />
          <AppTextField
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
          />
          <AppTextField
            id="phone"
            label="Phone"
            inputMode="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
          />
          <AppTextField
            id="emergency"
            label="Emergency Number"
            inputMode="tel"
            value={form.emergencyNumber || ""}
            onChange={(event) => updateField("emergencyNumber", event.target.value)}
          />
          <AppTextField
            id="pickup"
            label="Default pickup address"
            value={form.defaultPickup}
            onChange={(event) => updateField("defaultPickup", event.target.value)}
          />
          <AppTextField
            id="billing"
            label="Billing notes"
            value={form.billingNotes}
            onChange={(event) => updateField("billingNotes", event.target.value)}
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
                checked={form.receiveUpdates ?? true}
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
                checked={form.receiveOffers ?? true}
                onChange={(event) => updateField("receiveOffers", event.target.checked)}
                className="h-5 w-5 rounded border-slate-300 text-[#002A98] focus:ring-[#002A98]"
              />
            </label>
          </div>
        </SurfaceCard>

        <SurfaceCard className="space-y-4">
          <p className="text-sm font-semibold text-slate-900">App Settings</p>
          <label className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">Dark Mode</p>
              <p className="text-sm text-slate-500">Switch to dark theme</p>
            </div>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={toggleDarkMode}
              className="h-5 w-5 rounded border-slate-300 text-[#002A98] focus:ring-[#002A98]"
            />
          </label>
          <label className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">Location Services</p>
              <p className="text-sm text-slate-500">Enable location for accurate pickup</p>
            </div>
            <input
              type="checkbox"
              checked={locationEnabled}
              onChange={(e) => setLocationEnabled(e.target.checked)}
              className="h-5 w-5 rounded border-slate-300 text-[#002A98] focus:ring-[#002A98]"
            />
          </label>
        </SurfaceCard>

        <SurfaceCard className="space-y-3">
          <p className="text-sm font-semibold text-slate-900">Language</p>
          <select
            value={form.language || "English"}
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
            onClick={handleSave}
          >
            Save Changes
          </PrimaryButton>
        </div>
      </div>
    </PageScaffold>
  );
}
