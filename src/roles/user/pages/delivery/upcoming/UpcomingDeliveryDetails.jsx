import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { PageScaffold } from "../../../../../components/ui/PageScaffold.jsx";
import { SurfaceCard } from "../../../../../components/ui/SurfaceCard.jsx";
import { PrimaryButton } from "../../../../../components/ui/PrimaryButton.jsx";
import { GoogleMap, Marker, DirectionsRenderer } from "@react-google-maps/api";
import { useGoogleMaps } from "../../../../../hooks/useGoogleMaps.js";
import { MapLoader, MapError } from '../../../../../components/mapcomponent/MapLoader.jsx'
import { Phone, AlertTriangle } from 'lucide-react';

const upcomingDetails = {
  "up-001": {
    title: "Parcel Arrived",
    driver: "Jeff Doe",
    driverPhone: "+2348012345678",
    vehicle: "Toyota Hilux | U8EGD - MKD",
    pickupTitle: "Market Square Shop",
    pickupLocation: "Choba, Rivers State",
    pickupCoords: { lat: 4.8156, lng: 7.0498 },
    dropoffTitle: "Final Fantasy",
    dropoffLocation: "Eneka, Rivers State",
    dropoffCoords: { lat: 4.8196, lng: 7.0458 },
    date: "Jan 23, 2026 · 09:00 AM",
    vehicleType: "Small Pickup",
    color: "Gray",
    plate: "U8EGD - MKD",
    rating: "4.8 (30 Deliveries)",
    features: ["Verified"],
    parcelType: "Small Parcel",
  },
};

export function UpcomingDeliveryDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const delivery = upcomingDetails[id] ?? upcomingDetails["up-001"];
  const { isLoaded, loadError } = useGoogleMaps();
  const [map, setMap] = useState(null);
  const [directions, setDirections] = useState(null);
  const [showCancelPopup, setShowCancelPopup] = useState(false);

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

  const handleCallDriver = () => {
    window.location.href = `tel:${delivery.driverPhone}`;
  };

  return (
    <PageScaffold title="Upcoming Delivery">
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
                  onLoad={(m) => setMap(m)}
                >
                  {directions && <DirectionsRenderer directions={directions} />}
                </GoogleMap>
              </div>
              <div className="mt-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="h-1 w-full rounded-full bg-slate-200">
                  <div className="h-1 w-1/2 rounded-full bg-[#002A98]" />
                </div>
                <div className="mt-4 flex justify-between text-xs font-semibold text-slate-600">
                  <span>{delivery.pickupTitle}</span>
                  <span>{delivery.dropoffTitle}</span>
                </div>
              </div>
            </>
          )}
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
              <p className="font-semibold text-slate-900">Pickup Address</p>
              <p>{delivery.pickupTitle}</p>
              <p className="text-slate-500">{delivery.pickupLocation}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Dropoff Address</p>
              <p>{delivery.dropoffTitle}</p>
              <p className="text-slate-500">{delivery.dropoffLocation}</p>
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
                <p className="font-semibold text-slate-900">Vehicle Color</p>
                <p>{delivery.color}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Plate Number</p>
                <p>{delivery.plate}</p>
              </div>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Driver Rating</p>
              <p>{delivery.rating}</p>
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

        <div className="space-y-3">
          <PrimaryButton type="button" onClick={handleCallDriver} className="flex items-center justify-center gap-2">
            <Phone size={20} />
            Call Driver
          </PrimaryButton>
          <button
            type="button"
            onClick={() => setShowCancelPopup(true)}
            className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900"
          >
            Cancel Ride
          </button>
          <button
            type="button"
            onClick={() => console.log("Driver reported")}
            className="w-full rounded-2xl border border-red-600 bg-transparent px-4 py-3 text-sm font-semibold text-red-600"
          >
            Report Driver
          </button>
        </div>
      </div>

      {/* Cancel Confirmation Popup */}
      {showCancelPopup && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-950/30 px-4 py-6 sm:items-center">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
                <AlertTriangle size={20} className="text-yellow-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Cancel this ride?</h3>
                <p className="text-sm text-slate-500 mt-1">
                  Are you sure you want to cancel this upcoming delivery?
                </p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowCancelPopup(false)}
                className="flex-1 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900"
              >
                Keep Ride
              </button>
              <PrimaryButton className="flex-1" onClick={() => {
                setShowCancelPopup(false);
                navigate(-1);
              }}>
                Yes, Cancel
              </PrimaryButton>
            </div>
          </div>
        </div>
      )}
    </PageScaffold>
  );
}