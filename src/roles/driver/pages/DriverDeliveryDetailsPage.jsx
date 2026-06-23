import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, Clock, Phone, Navigation, CheckCircle, ChevronLeft } from "lucide-react";
import { GhostButton } from "../../../components/ui/GhostButton.jsx";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";

/**
 * DriverDeliveryDetailsPage — Full delivery details with actions.
 */
export function DriverDeliveryDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [delivery] = useState({
    id,
    from: "123 Main St, Choba",
    to: "456 Park Ave, Eneka",
    customerName: "John Doe",
    customerPhone: "+234 803 000 0000",
    vehicleType: "Mini Van",
    distance: 8.2,
    pickupETA: "4 mins",
    tripDuration: "22 mins",
    fare: 60000,
    parcelType: "Fragile Goods",
    status: "in_progress",
    timeline: [
      { step: "Order Placed", time: "10:30 AM", completed: true },
      { step: "Driver Assigned", time: "10:32 AM", completed: true },
      { step: "Driver En Route", time: "10:35 AM", completed: true },
      { step: "Arriving Soon", time: "10:39 AM", completed: false },
      { step: "Delivery Complete", time: "11:01 AM", completed: false },
    ],
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 z-20 border-b border-(--color-border) bg-white px-4 py-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-(--color-background)"
          >
            <ChevronLeft className="h-5 w-5" />
          
          </button>
          <h1 className="text-lg font-bold text-(--color-text-primary)">Delivery Details</h1>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="px-4 py-6 space-y-4"
      >
        {/* Locations Card */}
        <div className="rounded-2xl border border-(--color-border) bg-white p-4">
          <div className="space-y-4">
            <div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-(--color-primary) mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary)">
                    Pickup
                  </p>
                  <p className="text-sm font-semibold text-(--color-text-primary)">{delivery.from}</p>
                </div>
              </div>
            </div>
            <div className="border-l-2 border-dashed border-(--color-border) ml-2.5 h-8" />
            <div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-(--color-primary) mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary)">
                    Dropoff
                  </p>
                  <p className="text-sm font-semibold text-(--color-text-primary)">{delivery.to}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trip Details Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-(--color-border) bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary)">Distance</p>
            <p className="mt-2 text-xl font-bold text-(--color-primary)">{delivery.distance} km</p>
          </div>
          <div className="rounded-2xl border border-(--color-border) bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary)">Duration</p>
            <p className="mt-2 text-xl font-bold text-(--color-primary)">{delivery.tripDuration}</p>
          </div>
          <div className="rounded-2xl border border-(--color-border) bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary)">Vehicle</p>
            <p className="mt-2 text-sm font-bold text-(--color-text-primary)">{delivery.vehicleType}</p>
          </div>
          <div className="rounded-2xl border border-(--color-border) bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary)">Parcel</p>
            <p className="mt-2 text-sm font-bold text-(--color-text-primary)">{delivery.parcelType}</p>
          </div>
        </div>

        {/* Fare Card */}
        <div className="rounded-2xl border border-(--color-border) bg-gradient-to-br from-blue-50 to-white p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-(--color-text-secondary)">Trip Fare</p>
          <p className="mt-2 text-3xl font-bold text-(--color-primary)">₦{delivery.fare.toLocaleString()}</p>
        </div>

        {/* Customer Info */}
        <div className="rounded-2xl border border-(--color-border) bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary) mb-3">
            Customer
          </p>
          <div className="space-y-3">
            <div>
              <p className="text-sm font-semibold text-(--color-text-primary)">{delivery.customerName}</p>
              <p className="text-xs text-(--color-text-secondary)">{delivery.customerPhone}</p>
            </div>
            <button
              onClick={() => console.log("Call customer:", delivery.customerPhone)}
              className="w-full flex items-center justify-center gap-2 rounded-lg border border-(--color-primary) bg-white px-4 py-2.5 text-sm font-semibold text-(--color-primary) transition hover:bg-blue-50"
            >
              <Phone className="h-4 w-4" />
              Call Customer
            </button>
          </div>
        </div>

        {/* Timeline */}
        <div className="rounded-2xl border border-(--color-border) bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary) mb-4">
            Trip Timeline
          </p>
          <div className="space-y-3">
            {delivery.timeline.map((item, idx) => (
              <div key={idx} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div
                    className={`h-4 w-4 rounded-full ${
                      item.completed
                        ? "bg-(--color-primary)"
                        : "border-2 border-(--color-border) bg-white"
                    }`}
                  />
                  {idx < delivery.timeline.length - 1 && (
                    <div className="mt-1 h-6 w-0.5 bg-(--color-border)" />
                  )}
                </div>
                <div>
                  <p className={`text-sm font-semibold ${item.completed ? "text-(--color-text-primary)" : "text-(--color-text-secondary)"}`}>
                    {item.step}
                  </p>
                  <p className="text-xs text-(--color-text-secondary)">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        {/* <div className="flex gap-3 pb-4">
          <GhostButton
            type="button"
            className="flex-1 rounded-3xl flex items-center justify-center gap-2"
            onClick={() => console.log("Navigate to location")}
          >
            <Navigation className="h-4 w-4" />
            Navigate
          </GhostButton>
          {delivery.status === "in_progress" && (
            <PrimaryButton
              type="button"
              className="flex-1 rounded-3xl flex items-center justify-center gap-2"
              onClick={() => console.log("Complete delivery:", delivery.id)}
            >
              <CheckCircle className="h-4 w-4" />
              Complete Trip
            </PrimaryButton>
          )}
        </div> */}
      </motion.div>
    </div>
  );
}
