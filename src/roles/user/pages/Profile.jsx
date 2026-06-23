import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { ProfileHeader } from "../components/profile/ProfileHeader.jsx";
import { ProfileMenuItem } from "../components/profile/ProfileMenuItem.jsx";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { fetchUserProfile, updateUserProfileDraft } from "../../../services/user/userProfileService.js";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";

export function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    let active = true;
    fetchUserProfile().then((data) => {
      if (active) setProfile(data);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!profile) {
    return (
      <PageScaffold title="Profile">
        <p className="text-sm font-medium text-slate-500">Loading your profile…</p>
      </PageScaffold>
    );
  }

  return (
    <PageScaffold title="Profile" subtitle="Manage your account, security, and notification settings.">
      <div className="space-y-4">
        <ProfileHeader
          name={profile.fullName}
          subtitle={profile.title || "Rider profile"}
          avatar={profile.avatar}
          onAvatarChange={(newAvatar) => {
            // Save the new avatar
            fetchUserProfile().then(current => {
              updateUserProfileDraft({ ...current, avatar: newAvatar });
              setProfile({ ...current, avatar: newAvatar });
            });
          }}
        />
        <SurfaceCard className="space-y-3">
          <ProfileMenuItem
            label="Personal Info"
            description="Update your contact details, language, and notifications"
            onClick={() => navigate(USER_ROUTE_PATHS.PROFILE_PERSONAL)}
          />
          <ProfileMenuItem
            label="Login & Security"
            description="Manage password, verification, and login settings"
            onClick={() => navigate(USER_ROUTE_PATHS.PROFILE_SECURITY)}
          />
          <ProfileMenuItem
            label="Delete Account"
            description="Remove your account and all personal data"
            onClick={() => navigate(USER_ROUTE_PATHS.PROFILE_DELETE)}
          />
          <button
          // let this button be logging out user when they click the logout btn
            type="button"
            onClick={() => {
              console.log("User logged out");
              navigate(USER_ROUTE_PATHS.AUTH);
            }}
            className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-red-600 transition hover:border-red-400 hover:bg-red-50"
          >
            Log Out
            <span className="text-slate-500">›</span>
          </button>
        </SurfaceCard>
      </div>
    </PageScaffold>
  );
}
