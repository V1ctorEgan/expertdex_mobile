import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { fetchUserShipmentHistory } from "../../../services/user/userHistoryService.js";
import { ChevronRight } from "lucide-react";

export function HistoryPage() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    let active = true;
    fetchUserShipmentHistory().then((data) => {
      if (active) setRows(data);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <PageScaffold
      title="Shipment history"
      subtitle="Completed loads stay here with carriers, lanes, and settlement references."
    >
      <div className="space-y-3">
        {rows.map((row) => (
          <Link key={row.id} to={USER_ROUTE_PATHS.historyDetails(row.id)}>
            <SurfaceCard className="flex items-center justify-between gap-3 transition hover:ring-1 hover:ring-[var(--color-primary)]/25">
              <div>
                <p className="text-sm font-bold text-[var(--color-text-primary)]">
                  {row.id}
                </p>
                <p className="text-sm font-medium text-[var(--color-text-secondary)]">
                  {row.route}
                </p>
                <p className="mt-1 text-xs font-medium text-[var(--color-text-secondary)]">
                  Delivered {row.completedOn} · {row.carrier}
                </p>
              </div>
              <ChevronRight
                className="h-5 w-5 text-[var(--color-text-secondary)]"
                aria-hidden
              />
            </SurfaceCard>
          </Link>
        ))}
      </div>
    </PageScaffold>
  );
}
