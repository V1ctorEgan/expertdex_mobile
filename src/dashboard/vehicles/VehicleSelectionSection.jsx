import { ChevronLeft } from "lucide-react";
import { VehicleCategoryCard } from "./VehicleCategoryCard.jsx";
import { VEHICLE_CATEGORIES } from "../../../constants/vehicleData.js";

const categories = VEHICLE_CATEGORIES.map((v) => ({
  name: v.label,
  image: v.image,
  subtitle: v.desc,
}));

export function VehicleSelectionSection({ onBack, onSelectVehicle }) {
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
        <h1 className="text-2xl font-bold text-gray-900">Select Vehicle</h1>
      </div>

      {/* Vehicle Categories */}
      <div className="space-y-4">
        {categories.map((category) => (
          <VehicleCategoryCard
            key={category.name}
            image={category.image}
            name={category.name}
            subtitle={category.subtitle}
            onClick={() => onSelectVehicle(category.name)}
          />
        ))}
      </div>
    </div>
  );
}
