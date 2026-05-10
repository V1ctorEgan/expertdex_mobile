import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { GhostButton } from "../../../components/ui/GhostButton.jsx";
import { StatusPill } from "../../../components/ui/StatusPill.jsx";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { fetchUserDashboardSummary } from "../../../services/user/userDashboardService.js";
import { ArrowRight, Clock3 } from "lucide-react";

export function DashboardPage() {
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    let active = true;
    fetchUserDashboardSummary().then((data) => {
      if (active) setSummary(data);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!summary) {
    return (
      <PageScaffold title="Loading your workspace">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          Preparing live shipment context…
        </p>
      </PageScaffold>
    );
  }

  return (
    <PageScaffold
      title={`Hello, ${summary.greetingName}`}
      subtitle="Here is the live pulse across your open freight."
    >
      <SurfaceCard className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-text-secondary)]">
              Active shipment
            </p>
            <p className="mt-1 text-base font-bold text-[var(--color-text-primary)]">
              {summary.activeShipment.reference}
            </p>
            <p className="mt-1 text-sm font-medium text-[var(--color-text-secondary)]">
              {summary.activeShipment.carrier}
            </p>
          </div>
          <StatusPill tone="info">{summary.activeShipment.statusLabel}</StatusPill>
        </div>
        <div
          className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[var(--color-text-primary)]"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--color-primary) 8%, var(--color-surface))",
          }}
        >
          <Clock3
            className="h-4 w-4 text-[var(--color-primary)]"
            aria-hidden
          />
          <span>{summary.activeShipment.etaWindow}</span>
        </div>
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          Last scan: {summary.activeShipment.lastEvent}
        </p>
        <Link
          to={USER_ROUTE_PATHS.tracking("active")}
          className="inline-flex items-center gap-2 text-sm font-bold text-[var(--color-primary)]"
        >
          Open tracking
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </SurfaceCard>

      <div className="grid grid-cols-3 gap-3">
        {summary.quickStats.map((stat) => (
          <SurfaceCard key={stat.label} padding="p-4" className="space-y-1">
            <p className="text-lg font-bold text-[var(--color-text-primary)]">
              {stat.value}
            </p>
            <p className="text-[11px] font-semibold leading-snug text-[var(--color-text-secondary)]">
              {stat.label}
            </p>
          </SurfaceCard>
        ))}
      </div>

      <SurfaceCard className="space-y-3">
        <div>
          <p className="text-sm font-bold text-[var(--color-text-primary)]">
            Need another truck?
          </p>
          <p className="text-sm font-medium text-[var(--color-text-secondary)]">
            Start a structured request with pickup windows and equipment class.
          </p>
        </div>
        <PrimaryButton
          type="button"
          onClick={() => navigate(USER_ROUTE_PATHS.REQUEST_TRUCK)}
        >
          Request a truck
        </PrimaryButton>
        <GhostButton
          type="button"
          className="mt-2"
          onClick={() => navigate(USER_ROUTE_PATHS.VEHICLE_SELECTION)}
        >
          Choose equipment first
        </GhostButton>
      </SurfaceCard>
    </PageScaffold>
  );
}
