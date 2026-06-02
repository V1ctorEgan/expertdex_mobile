import { ChevronRight } from "lucide-react";

export function VehicleCategoryCard({ image, name, subtitle, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between rounded-3xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-blue-600"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 overflow-hidden">
          <img src={image} alt={name} className="h-8 w-8 object-contain" />
        </div>
        <div className="text-left">
          <span className="text-sm font-semibold text-gray-900">{name}</span>
          <p className="text-xs text-gray-600">{subtitle}</p>
        </div>
      </div>
      <ChevronRight className="h-5 w-5 text-gray-400 flex-shrink-0" />
    </button>
  );
}
