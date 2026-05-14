import { ArrowRight, Truck } from "lucide-react";

const categories = [
  { name: "Vans" },
  { name: "Pickup Truck" },
  { name: "Dyna Truck" },
  { name: "Flatbed Truck" },
  { name: "Box Truck" },
  { name: "Safe-loader Truck" },
];

export function VehicleSelection() {
  return (
    <div className="min-h-screen bg-(--color-background) px-4 py-6">
      <div className="mx-auto w-full max-w-sm space-y-5">
        <h1 className="text-2xl font-bold text-(--color-text-primary)">Select Vehicle</h1>

        <div className="space-y-4">
          {categories.map((category) => (
            <button
              key={category.name}
              type="button"
              onClick={() => console.log(category.name)}
              className="flex w-full items-center justify-between rounded-3xl border border-(--color-border) bg-white p-4 shadow-sm transition hover:border-(--color-primary)"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-(--color-background)">
                  <Truck className="h-6 w-6 text-(--color-primary)" />
                </div>
                <span className="text-sm font-semibold text-(--color-text-primary)">{category.name}</span>
              </div>
              <ArrowRight className="h-5 w-5 text-(--color-text-secondary)" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
