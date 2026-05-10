import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { KeyValueRow } from "../../../components/ui/KeyValueRow.jsx";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { fetchUserShipmentHistoryItem } from "../../../services/user/userHistoryService.js";
import { fetchShipmentTrackingTimeline } from "../../../services/user/userTrackingService.js";

export function HistoryDetailsPage() {
  const { shipmentId } = useParams();
  const navigate = useNavigate();
  const [record, setRecord] = useState(null);
  const [timeline, setTimeline] = useState(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchUserShipmentHistoryItem(shipmentId),
      fetchShipmentTrackingTimeline(shipmentId),
    ]).then(([item, events]) => {
      if (!active) return;
      setRecord(item);
      setTimeline(events);
    });
    return () => {
      active = false;
    };
  }, [shipmentId]);

  if (!record || !timeline) {
    return (
      <PageScaffold title="Loading shipment">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          Retrieving record details…
        </p>
      </PageScaffold>
    );
  }

  return (
    <PageScaffold
      title={record.id}
      subtitle={record.route}
      footer={
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="w-full text-center text-sm font-bold text-[var(--color-primary)]"
        >
          Back to history
        </button>
      }
    >
      <SurfaceCard className="space-y-1">
        <KeyValueRow label="Delivered" value={record.completedOn} />
        <KeyValueRow label="Carrier" value={record.carrier} />
        <KeyValueRow label="Linehaul" value={record.cost} emphasize />
        <KeyValueRow label="Cargo" value={record.summary} />
      </SurfaceCard>

      <SurfaceCard className="space-y-3">
        <p className="text-sm font-bold text-[var(--color-text-primary)]">
          Milestone archive
        </p>
        <ol className="space-y-3">
          {timeline.events.map((event) => (
            <li
              key={`${event.time}-${event.title}`}
              className="rounded-xl p-3"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--color-primary) 6%, var(--color-surface))",
              }}
            >
              <p className="text-xs font-bold text-[var(--color-primary)]">
                {event.time}
              </p>
              <p className="text-sm font-bold text-[var(--color-text-primary)]">
                {event.title}
              </p>
              <p className="text-sm font-medium text-[var(--color-text-secondary)]">
                {event.detail}
              </p>
            </li>
          ))}
        </ol>
      </SurfaceCard>

      <PrimaryButton
        type="button"
        onClick={() => navigate(USER_ROUTE_PATHS.PAYMENTS)}
      >
        View related payments
      </PrimaryButton>
      <Link
        to={USER_ROUTE_PATHS.HISTORY}
        className="block text-center text-sm font-bold text-[var(--color-text-secondary)]"
      >
        Browse all shipments
      </Link>
    </PageScaffold>
  );
}
