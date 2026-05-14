import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { AppLogo } from "../../components/common/AppLogo.jsx";
import { Button } from "../../components/common/Button.jsx";

export function LocationAccess() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-(--color-background) px-4 py-6">
      <div className="mx-auto w-full max-w-sm">
        <div className="relative overflow-hidden rounded-4xl bg-[#E5E7EB] pb-[58%] shadow-sm">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,42,152,0.12),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,149,0,0.14),transparent_30%)]" />
          <div className="absolute left-4 top-4 rounded-full border border-white/80 bg-white/90 px-3 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-(--color-text-secondary) shadow-sm">
            Location access
          </div>
          <div className="absolute left-8 top-20 h-3 w-3 rounded-full bg-(--color-primary) shadow-lg" />
          <div className="absolute left-20 top-28 h-3 w-3 rounded-full bg-(--color-primary) shadow-lg" />
          <div className="absolute left-28 top-36 h-3 w-3 rounded-full bg-(--color-primary) shadow-lg" />
          <div className="absolute left-10 top-22 h-0.5 w-36 rounded-full bg-(--color-primary)/30" />
          <div className="absolute right-12 top-28 h-14 w-14 rounded-full bg-[#FFBAC8] shadow-md" />
          <div className="absolute right-10 top-32 h-6 w-6 rounded-full bg-[#FF375F]" />
          <div className="absolute left-16 top-40 h-14 w-14 rounded-full bg-[#FFB86B] opacity-70" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-white/90 to-transparent" />
        </div>

        <div className="-mt-24 rounded-t-3xl bg-white p-6 shadow-[0_24px_60px_-30px_rgba(17,24,39,0.18)]">
          <div className="flex items-start justify-between gap-4">
            <div className="rounded-3xl bg-(--color-background) p-4 shadow-sm">
              <div className="relative h-20 w-20 overflow-hidden rounded-3xl bg-[#FFF1E0]">
                <div className="absolute -left-4 -top-4 h-14 w-14 rounded-full bg-[#FF9500]/20" />
                <div className="absolute right-2 top-6 h-10 w-10 rounded-full bg-[#FF9500]/30" />
                <div className="absolute bottom-3 right-3 h-3 w-10 rounded-full bg-(--color-primary)" />
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-(--color-border) bg-(--color-background) text-(--color-text-secondary) shadow-sm"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4 space-y-3">
            <h1 className="text-2xl font-bold text-(--color-text-primary)">
              Allow location access
            </h1>
            <p className="text-sm leading-6 text-(--color-text-secondary)">
              We need your location to find nearby vehicles
            </p>
          </div>

          <div className="mt-6 space-y-3">
            <Button
              type="button"
              onClick={() => {
                console.log("Location access granted");
                navigate("/home");
              }}
            >
              Allow location access
            </Button>

            <button
              type="button"
              onClick={() => navigate("/home")}
              className="w-full rounded-2xl border border-(--color-border) bg-white px-4 py-3 text-sm font-semibold text-(--color-primary) transition hover:bg-(--color-background)"
            >
              Maybe later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
