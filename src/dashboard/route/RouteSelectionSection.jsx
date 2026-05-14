import { useState } from "react";
import { ChevronLeft, Plus, ArrowUpDown } from "lucide-react";
import { Button } from "../../components/common/Button.jsx";

const recentLocations = Array.from({ length: 5 }, (_, index) => ({
  id: index,
  title: "Market square shop",
  subtitle: "Choba, Rivers State",
}));

export function RouteSelectionSection({ onBack, onContinue }) {
  const [pickupLocation, setPickupLocation] = useState({
    title: "Market square shop",
    subtitle: "Choba, Rivers State",
  });

  const [dropoffLocation, setDropoffLocation] = useState({
    title: "Final Fantasy",
    subtitle: "Eneka Flyover, Rivers State",
  });

  const handleSwap = () => {
    const temp = pickupLocation;
    setPickupLocation(dropoffLocation);
    setDropoffLocation(temp);
  };

  return (
    <div className="px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white border border-gray-200 text-gray-600 shadow-sm"
          aria-label="Back"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Your route</h1>
      </div>

      {/* Route Inputs */}
      <div className="space-y-4">
        {/* Pickup Location */}
        <div className="rounded-3xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
                Pickup location
              </p>
              <p className="mt-3 text-sm font-semibold text-gray-900">
                {pickupLocation.title}
              </p>
              <p className="mt-1 text-xs text-gray-600">
                {pickupLocation.subtitle}
              </p>
            </div>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-gray-200 bg-gray-50 text-blue-600 shadow-sm flex-shrink-0"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Swap Icon */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleSwap}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm hover:bg-gray-50"
          >
            <ArrowUpDown className="h-5 w-5 text-blue-600" />
          </button>
        </div>

        {/* Dropoff Location */}
        <div className="rounded-3xl border border-gray-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
            Dropoff location (Where To)
          </p>
          <p className="mt-3 text-sm font-semibold text-gray-900">
            {dropoffLocation.title}
          </p>
          <p className="mt-1 text-xs text-gray-600">
            {dropoffLocation.subtitle}
          </p>
        </div>
      </div>

      {/* Recent Locations */}
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
          Recent locations
        </p>

        {recentLocations.map((item) => (
          <button
            key={item.id}
            type="button"
            className="w-full rounded-3xl border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:bg-gray-50"
          >
            <p className="text-sm font-semibold text-gray-900">{item.title}</p>
            <p className="mt-1 text-xs text-gray-600">{item.subtitle}</p>
          </button>
        ))}
      </div>

      {/* Continue Button */}
      <Button onClick={onContinue} className="w-full">
        Continue
      </Button>
    </div>
  );
}
