import { useNavigate, useParams } from "react-router-dom";
import { PageScaffold } from "../../../../../components/ui/PageScaffold.jsx";
import { SurfaceCard } from "../../../../../components/ui/SurfaceCard.jsx";
import { PrimaryButton } from "../../../../../components/ui/PrimaryButton.jsx";

const pastDetails = {
  "past-001": {
    title: "Parcel Arrived",
    driver: "Jeff Doe",
    vehicle: "Toyota Hilux | U8EGD - MKD",
    pickupLocation: "Eneka",
    dropoffLocation: "Choba",
    date: "Jan 23, 2026 · 09:00 AM",
    vehicleType: "Small Pickup",
    color: "Gray",
    plate: "U8EGD - MKD",
    rating: "4.8 (30 Deliveries)",
    fare: "₦60,000.00",
    features: ["AC", "No Smoking", "Verified"],
  },
  "past-002": {
    title: "Parcel Arrived",
    driver: "Jeff Doe",
    vehicle: "Toyota Hilux | U8EGD - MKD",
    pickupLocation: "Eneka",
    dropoffLocation: "Choba",
    date: "Jan 23, 2026 · 09:00 AM",
    vehicleType: "Small Pickup",
    color: "Gray",
    plate: "U8EGD - MKD",
    rating: "4.8 (30 Deliveries)",
    fare: "₦60,000.00",
    features: ["AC", "No Smoking", "Verified"],
  },
};

export function PastDeliveryDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const delivery = pastDetails[id] ?? pastDetails["past-001"];

  return (
    <PageScaffold title="Past Delivery">
      <div className="space-y-4 pb-24">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#002A98]"
        >
          ‹ Back
        </button>

        <div className="rounded-3xl bg-slate-100 p-5">
          <div className="h-44 rounded-3xl bg-slate-200" />
          <div className="mt-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="h-1 w-full rounded-full bg-slate-200">
              <div className="h-1 w-1/2 rounded-full bg-[#002A98]" />
            </div>
            <p className="mt-4 text-sm text-slate-500">Map preview coming soon</p>
          </div>
        </div>

        <SurfaceCard className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-slate-900">{delivery.title}</p>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
              Parcel Arrived
            </span>
          </div>
          <div className="space-y-3 text-sm text-slate-600">
            <div>
              <p className="font-semibold text-slate-900">Driver</p>
              <p>{delivery.driver}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Vehicle</p>
              <p>{delivery.vehicle}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Pickup</p>
              <p>{delivery.pickupLocation}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Dropoff</p>
              <p>{delivery.dropoffLocation}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="font-semibold text-slate-900">Date</p>
                <p>{delivery.date}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Vehicle</p>
                <p>{delivery.vehicleType}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="font-semibold text-slate-900">Color</p>
                <p>{delivery.color}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Plate</p>
                <p>{delivery.plate}</p>
              </div>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Rating</p>
              <p>{delivery.rating}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Fare</p>
              <p>{delivery.fare}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {delivery.features.map((feature) => (
                <span key={feature} className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </SurfaceCard>

        <PrimaryButton type="button" onClick={() => console.log("View route")}>
          View Route
        </PrimaryButton>
      </div>
    </PageScaffold>
  );
}
