import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { AppTextField } from "../../../components/ui/AppTextField.jsx";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { GhostButton } from "../../../components/ui/GhostButton.jsx";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import {
  fetchUserProfile,
  updateUserProfileDraft,
} from "../../../services/user/userProfileService.js";

export function EditProfilePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    let active = true;
    fetchUserProfile().then((data) => {
      if (active) setForm(data);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!form) {
    return (
      <PageScaffold title="Edit profile">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          Loading editable fields…
        </p>
      </PageScaffold>
    );
  }

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <PageScaffold
      title="Edit profile"
      subtitle="Changes stay on-device until backend profiles ship—this flow mirrors the future PATCH contract."
    >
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
      <PrimaryButton
        type="button"
        onClick={async () => {
          await updateUserProfileDraft(form);
          navigate(USER_ROUTE_PATHS.PROFILE);
        }}
      >
        Save changes
      </PrimaryButton>
      <GhostButton type="button" onClick={() => navigate(-1)}>
        Cancel
      </GhostButton>
    </PageScaffold>
  );
}
