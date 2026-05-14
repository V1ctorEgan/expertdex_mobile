import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { KeyValueRow } from "../../../components/ui/KeyValueRow.jsx";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { brandingSupport } from "../../../constants/branding.js";
import { fetchUserProfile } from "../../../services/user/userProfileService.js";


export function ProfilePage() {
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
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          Loading your account…
        </p>
      </PageScaffold>
    );
  }

  return (
    <PageScaffold
      title="Profile"
      subtitle="Operational contacts and billing preferences travel with every shipment you book."
    >
   
      
      <SurfaceCard className="space-y-1">
        <KeyValueRow label="Name" value={profile.fullName} />
        <KeyValueRow label="Title" value={profile.title} />
        <KeyValueRow label="Company" value={profile.company} />
        <KeyValueRow label="Email" value={profile.email} />
        <KeyValueRow label="Phone" value={profile.phone} />
      </SurfaceCard>

      <SurfaceCard className="space-y-1">
        <KeyValueRow label="Default pickup" value={profile.defaultPickup} />
        <KeyValueRow label="Billing" value={profile.billingNotes} />
      </SurfaceCard>

      <SurfaceCard className="space-y-2">
        <p className="text-sm font-bold text-[var(--color-text-primary)]">
          Support
        </p>
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          {brandingSupport.supportBlurb}
        </p>
      </SurfaceCard>

      <PrimaryButton
        type="button"
        onClick={() => navigate(USER_ROUTE_PATHS.PROFILE_EDIT)}
      >
        Edit profile
      </PrimaryButton>
    </PageScaffold>
  );
}
