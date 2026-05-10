import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { fetchVehicleFleetOptions } from "../../../services/user/userFleetCatalogService.js";
import { Check } from "lucide-react";

export function VehicleSelectionPage() {
  const navigate = useNavigate();
  const [options, setOptions] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    let active = true;
    fetchVehicleFleetOptions().then((rows) => {
      if (active) {
        setOptions(rows);
        setSelectedId(rows[0]?.id ?? null);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <PageScaffold
      title="Choose equipment"
      subtitle="Pick the vehicle class that matches how your freight moves. Dispatch uses this to prioritize qualified carriers."
    >
      <div className="space-y-3">
        {options.map((option) => {
          const selected = option.id === selectedId;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setSelectedId(option.id)}
              className={`w-full rounded-2xl border bg-[var(--color-surface)] p-4 text-left shadow-sm transition ${
                selected
                  ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/20"
                  : "border-[var(--color-border)] hover:border-[var(--color-primary)]/35"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-bold text-[var(--color-text-primary)]">
                    {option.name}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--color-text-secondary)]">
                    {option.capacity}
                  </p>
                  <p className="mt-2 text-xs font-bold uppercase tracking-wide text-[var(--color-text-secondary)]">
                    Best for
                  </p>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {option.bestFor}
                  </p>
                </div>
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full border ${
                    selected
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                      : "border-[var(--color-border)] bg-[var(--color-surface)] text-transparent"
                  }`}
                  aria-hidden
                >
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
              </div>
            </button>
          );
        })}
      </div>
      <PrimaryButton
        type="button"
        disabled={!selectedId}
        onClick={() => navigate(USER_ROUTE_PATHS.REQUEST_TRUCK)}
      >
        Use this equipment class
      </PrimaryButton>
    </PageScaffold>
  );
}
