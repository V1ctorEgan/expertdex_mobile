import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { AppTextField } from "../../../components/ui/AppTextField.jsx";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { GhostButton } from "../../../components/ui/GhostButton.jsx";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import {
  fetchTruckRequestDraftDefaults,
  submitTruckRequestPreview,
} from "../../../services/user/userBookingService.js";

export function RequestTruckPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    let active = true;
    fetchTruckRequestDraftDefaults().then((draft) => {
      if (active) setForm(draft);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!form) {
    return (
      <PageScaffold title="Preparing request">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          Loading your saved defaults…
        </p>
      </PageScaffold>
    );
  }

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <PageScaffold
      title="Request a truck"
      subtitle="Share accurate pickup and cargo details—carriers respond faster when the basics are complete."
      footer={
        <button
          type="button"
          onClick={() => navigate(USER_ROUTE_PATHS.VEHICLE_SELECTION)}
          className="w-full text-center text-sm font-semibold text-blue-700"
        >
          Adjust equipment class
        </button>
      }
    >
      <SurfaceCard className="space-y-4">
        <AppTextField
          id="pickup"
          label="Pickup location"
          value={form.pickupAddress}
          onChange={(event) => updateField("pickupAddress", event.target.value)}
        />
        <AppTextField
          id="dropoff"
          label="Delivery location"
          value={form.dropoffAddress}
          onChange={(event) => updateField("dropoffAddress", event.target.value)}
        />
        <AppTextField
          id="cargo"
          label="Cargo description"
          value={form.cargoDescription}
          onChange={(event) =>
            updateField("cargoDescription", event.target.value)
          }
        />
        <AppTextField
          id="ready"
          label="Ready time"
          value={form.readyTime}
          onChange={(event) => updateField("readyTime", event.target.value)}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <AppTextField
            id="contact"
            label="Onsite contact"
            value={form.contactName}
            onChange={(event) => updateField("contactName", event.target.value)}
          />
          <AppTextField
            id="phone"
            label="Contact phone"
            inputMode="tel"
            value={form.contactPhone}
            onChange={(event) =>
              updateField("contactPhone", event.target.value)
            }
          />
        </div>
      </SurfaceCard>
      <PrimaryButton
        type="button"
        onClick={async () => {
          const preview = await submitTruckRequestPreview(form);
          navigate(USER_ROUTE_PATHS.requestDetails(preview.requestId));
        }}
      >
        Review request
      </PrimaryButton>
      <GhostButton type="button" onClick={() => navigate(-1)}>
        Back
      </GhostButton>
    </PageScaffold>
  );
}
