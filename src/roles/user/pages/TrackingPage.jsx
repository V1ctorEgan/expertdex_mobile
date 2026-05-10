import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { StatusPill } from "../../../components/ui/StatusPill.jsx";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { fetchShipmentTrackingTimeline } from "../../../services/user/userTrackingService.js";
import { userDashboardSummary } from "../../../data/user/dashboardSummary.js";

export function TrackingPage() {
  const { shipmentId } = useParams();
  const [timeline, setTimeline] = useState(null);

  useEffect(() => {
    let active = true;
    fetchShipmentTrackingTimeline(shipmentId ?? "active").then((payload) => {
      if (active) setTimeline(payload);
    });
    return () => {
      active = false;
    };
  }, [shipmentId]);

  const headline =
    shipmentId === "active"
      ? userDashboardSummary.activeShipment.reference
      : `Shipment ${shipmentId}`;

  if (!timeline) {
    return (
      <PageScaffold title="Loading tracking">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          Fetching milestone updates…
        </p>
      </PageScaffold>
    );
  }

  return (
    <PageScaffold
      title="Live tracking"
      subtitle={headline}
      footer={
        <Link
          to={USER_ROUTE_PATHS.DASHBOARD}
          className="text-center text-sm font-bold text-[var(--color-primary)]"
        >
          Back to dashboard
        </Link>
      }
    >
      <SurfaceCard className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-text-secondary)]">
            Shipment ID
          </p>
          <p className="text-base font-bold text-[var(--color-text-primary)]">
            {timeline.shipmentId === "active"
              ? userDashboardSummary.activeShipment.id
              : timeline.shipmentId}
          </p>
        </div>
        <StatusPill tone="info">In transit</StatusPill>
      </SurfaceCard>

      <SurfaceCard className="space-y-4">
        <p className="text-sm font-bold text-[var(--color-text-primary)]">
          Milestones
        </p>
        <ol className="space-y-4 border-l border-[var(--color-border)] pl-4">
          {timeline.events.map((event) => (
            <li key={`${event.time}-${event.title}`} className="relative">
              <span className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-[var(--color-primary)] ring-4 ring-[var(--color-surface)]" />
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
    </PageScaffold>
  );
}
