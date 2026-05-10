import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { KeyValueRow } from "../../../components/ui/KeyValueRow.jsx";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { StatusPill } from "../../../components/ui/StatusPill.jsx";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { fetchTruckRequestSummary } from "../../../services/user/userBookingService.js";

export function RequestDetailsPage() {
  const navigate = useNavigate();
  const { requestId } = useParams();
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    let active = true;
    fetchTruckRequestSummary(requestId).then((payload) => {
      if (active) setSummary(payload);
    });
    return () => {
      active = false;
    };
  }, [requestId]);

  if (!summary) {
    return (
      <PageScaffold title="Loading request">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          Preparing your summary…
        </p>
      </PageScaffold>
    );
  }

  return (
    <PageScaffold
      title="Request summary"
      subtitle="Confirm the operational snapshot before dispatch broadcasts this to qualified carriers."
    >
      <SurfaceCard className="space-y-2">
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="text-sm font-bold text-[var(--color-text-primary)]">
            Reference {summary.requestId}
          </p>
          <StatusPill tone="warning">Awaiting assignment</StatusPill>
        </div>
        <KeyValueRow label="Pickup" value={summary.pickupAddress} />
        <KeyValueRow label="Delivery" value={summary.dropoffAddress} />
        <KeyValueRow label="Cargo" value={summary.cargoDescription} />
        <KeyValueRow label="Ready" value={summary.readyTime} />
        <KeyValueRow
          label="Contact"
          value={`${summary.contactName} · ${summary.contactPhone}`}
        />
      </SurfaceCard>
      <SurfaceCard className="space-y-2">
        <p className="text-sm font-bold text-[var(--color-text-primary)]">
          What happens next
        </p>
        <ul className="list-disc space-y-2 pl-5 text-sm font-medium text-[var(--color-text-secondary)]">
          <li>Dispatch validates equipment class and appointment feasibility.</li>
          <li>You receive carrier options with transparent linehaul pricing.</li>
          <li>Upon acceptance, tracking activates automatically.</li>
        </ul>
      </SurfaceCard>
      <PrimaryButton
        type="button"
        onClick={() => navigate(USER_ROUTE_PATHS.DASHBOARD)}
      >
        Return to dashboard
      </PrimaryButton>
    </PageScaffold>
  );
}
