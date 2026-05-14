import { useNavigate } from "react-router-dom";
import { Search, Home as HomeIcon, Package, CreditCard, User } from "lucide-react";
import { AppLogo } from "../../components/common/AppLogo.jsx";
import { Button } from "../../components/common/Button.jsx";
import { Input } from "../../components/common/Input.jsx";

const recentLocations = Array.from({ length: 5 }, (_, index) => ({
  id: index,
  title: "Market square shop",
  subtitle: "Choba, Rivers State",
}));

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-(--color-background) pb-28 px-4 pt-6">
      <div className="mx-auto w-full max-w-sm">
        <div className="flex items-center justify-between">
          <AppLogo size="sm" showText={false} />
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white border border-(--color-border) shadow-sm" />
        </div>

        <div className="mt-8 space-y-5">
          <h1 className="text-3xl font-bold leading-tight text-(--color-text-primary)">
            Deliver anywhere . Anytime
          </h1>

          <div className="rounded-3xl bg-white border border-(--color-border) p-4 shadow-sm">
            <Input
              label="Where to?"
              placeholder="Where to?"
              leftIcon={Search}
              className="mb-0"
            />
          </div>

          <div className="space-y-4">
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

          <Button type="button" onClick={() => navigate("/route-selection")} className="mt-2">
            Request Transport
          </Button>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 border-t border-(--color-border) bg-(--color-background) px-4 py-3">
        <div className="mx-auto flex w-full max-w-sm justify-between">
          <button className="flex flex-col items-center gap-1 text-(--color-primary)">
            <HomeIcon className="h-5 w-5" />
            <span className="text-xs font-semibold">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-(--color-text-secondary)">
            <Package className="h-5 w-5" />
            <span className="text-xs font-semibold">Delivery</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-(--color-text-secondary)">
            <CreditCard className="h-5 w-5" />
            <span className="text-xs font-semibold">Payments</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-(--color-text-secondary)">
            <User className="h-5 w-5" />
            <span className="text-xs font-semibold">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
