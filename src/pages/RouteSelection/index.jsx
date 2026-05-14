import { useNavigate } from "react-router-dom";
import { ChevronLeft, Plus, ArrowUpDown } from "lucide-react";
import { Button } from "../../components/common/Button.jsx";

const recentLocations = Array.from({ length: 5 }, (_, index) => ({
  id: index,
  title: "Market square shop",
  subtitle: "Choba, Rivers State",
}));

export function RouteSelection() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-(--color-background) px-4 py-6">
      <div className="mx-auto w-full max-w-sm">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white border border-(--color-border) text-(--color-text-secondary) shadow-sm"
            aria-label="Back"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <h1 className="text-2xl font-bold text-(--color-text-primary)">Your route</h1>
        </div>

        <div className="mt-6 space-y-4">
          <div className="rounded-3xl border border-(--color-border) bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-(--color-text-secondary)">
                  Pickup location
                </p>
                <p className="mt-3 text-sm font-semibold text-(--color-text-primary)">
                  Market square shop
                </p>
                <p className="mt-1 text-xs text-(--color-text-secondary)">
                  Choba, Rivers State
                </p>
              </div>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-(--color-border) bg-(--color-background) text-(--color-primary) shadow-sm"
              >
                <Plus className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white border border-(--color-border) shadow-sm">
              <ArrowUpDown className="h-5 w-5 text-(--color-primary)" />
            </div>
          </div>

          <div className="rounded-3xl border border-(--color-border) bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-(--color-text-secondary)">
              Dropoff location
            </p>
            <p className="mt-3 text-sm font-semibold text-(--color-text-primary)">
              Final Fantasy
            </p>
            <p className="mt-1 text-xs text-(--color-text-secondary)">
              Eneka flyover, Rivers State
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-(--color-text-secondary)">
            Recent locations
          </p>

          {recentLocations.map((item) => (
            <button
              key={item.id}
              type="button"
              className="w-full rounded-3xl border border-(--color-border) bg-white p-4 text-left shadow-sm transition hover:bg-(--color-background)"
            >
              <p className="text-sm font-semibold text-(--color-text-primary)">{item.title}</p>
              <p className="mt-1 text-xs text-(--color-text-secondary)">{item.subtitle}</p>
            </button>
          ))}
        </div>

        <Button type="button" onClick={() => navigate("/vehicle-selection")} className="mt-6">
          Continue
        </Button>
      </div>
    </div>
  );
}
