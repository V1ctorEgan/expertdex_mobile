import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { PageScaffold } from "../../../../../components/ui/PageScaffold.jsx";
import { SurfaceCard } from "../../../../../components/ui/SurfaceCard.jsx";
import { GoogleMap, DirectionsRenderer } from "@react-google-maps/api";
import { useGoogleMaps } from "../../../../../hooks/useGoogleMaps.js";
import { MapLoader, MapError } from '../../../../../components/mapcomponent/MapLoader.jsx';

const pastDetails = {
  "past-001": {
    title: "Parcel Arrived",
    driver: "Jeff Doe",
    vehicle: "Toyota Hilux | U8EGD - MKD",
    pickupLocation: "Eneka, Rivers State",
    pickupCoords: { lat: 4.8156, lng: 7.0498 },
    dropoffLocation: "Choba, Rivers State",
    dropoffCoords: { lat: 4.8196, lng: 7.0458 },
    date: "Jan 23, 2026 · 09:00 AM",
    vehicleType: "Small Pickup",
    color: "Gray",
    plate: "U8EGD - MKD",
    rating: "4.8 (30 Deliveries)",
    fare: "₦60,000.00",
    features: ["Verified"],
    parcelType: "Small Parcel",
  },
  "past-002": {
    title: "Parcel Arrived",
    driver: "Jeff Doe",
    vehicle: "Toyota Hilux | U8EGD - MKD",
    pickupLocation: "Eneka, Rivers State",
    pickupCoords: { lat: 4.8156, lng: 7.0498 },
    dropoffLocation: "Choba, Rivers State",
    dropoffCoords: { lat: 4.8196, lng: 7.0458 },
    date: "Jan 23, 2026 · 09:00 AM",
    vehicleType: "Small Pickup",
    color: "Gray",
    plate: "U8EGD - MKD",
    rating: "4.8 (30 Deliveries)",
    fare: "₦60,000.00",
    features: ["Verified"],
    parcelType: "Medium Parcel",
  },
};

export function PastDeliveryDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const delivery = pastDetails[id] ?? pastDetails["past-001"];
  const { isLoaded, loadError } = useGoogleMaps();
  const [directions, setDirections] = useState(null);

  // Load directions
  useEffect(() => {
    if (isLoaded && delivery.pickupCoords && delivery.dropoffCoords) {
      const svc = new window.google.maps.DirectionsService();
      svc.route(
        {
          origin: delivery.pickupCoords,
          destination: delivery.dropoffCoords,
          travelMode: window.google.maps.TravelMode.DRIVING,
        },
        (result, status) => {
          if (status === "OK") {
            setDirections(result);
          }
        }
      );
    }
  }, [isLoaded, delivery]);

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

        {/* Map Section */}
        <div className="rounded-3xl bg-slate-100 p-5">
          {!isLoaded && !loadError && <div className="h-44 rounded-3xl bg-slate-200"><MapLoader /></div>}
          {loadError && <div className="h-44 rounded-3xl bg-slate-200"><MapError error={loadError} /></div>}
          {isLoaded && (
            <>
              <div className="h-44 rounded-3xl overflow-hidden">
                <GoogleMap
                  mapContainerStyle={{ width: "100%", height: "100%" }}
                  center={delivery.pickupCoords}
                  zoom={14}
                  options={{ disableDefaultUI: true }}
                >
                  {directions && <DirectionsRenderer directions={directions} />}
                </GoogleMap>
              </div>
              <div className="mt-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="h-1 w-full rounded-full bg-slate-200">
                  <div className="h-1 w-full rounded-full bg-emerald-500" />
                </div>
                <div className="mt-4 flex justify-between text-xs font-semibold text-slate-600">
                  <span>Pickup</span>
                  <span>Dropoff</span>
                </div>
              </div>
            </>
          )}
        </div>

        <SurfaceCard className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-slate-900">{delivery.title}</p>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
              Delivered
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
                <p className="font-semibold text-slate-900">Parcel Type</p>
                <p>{delivery.parcelType}</p>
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
              <p className="text-lg font-bold text-[#002A98]">{delivery.fare}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {delivery.features.map((feature) => (
                <span key={feature} className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </SurfaceCard>
      </div>
    </PageScaffold>
  );
}