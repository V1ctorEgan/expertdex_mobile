import { DeliveryCard } from "./DeliveryCard.jsx";

export function UpcomingDeliveryCard({ delivery, onClick }) {
  return (
    <DeliveryCard onClick={onClick}>
      <div className="flex min-w-0 items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#002A98]/10 text-2xl text-[#002A98]">🚚</div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-900">{delivery.title}</p>
          <p className="mt-1 text-xs text-slate-500">{delivery.date}</p>
          <div className="mt-3 space-y-2 text-xs text-slate-600">
            <p>
              <span className="font-semibold text-slate-900">Pickup:</span> {delivery.pickupLocation}
            </p>
            <p>
              <span className="font-semibold text-slate-900">Dropoff:</span> {delivery.dropoffLocation}
            </p>
            <p>
              <span className="font-semibold text-slate-900">Vehicle:</span> {delivery.vehicleType}
            </p>
          </div>
        </div>
      </div>
      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
        {delivery.status}
      </span>
    </DeliveryCard>
  );
}
