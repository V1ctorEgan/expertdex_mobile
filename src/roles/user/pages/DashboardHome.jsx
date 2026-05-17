import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { MainDashboardLayout } from "../../../dashboard/layouts/MainDashboardLayout.jsx";
import { HomeSearchSection } from "../../../dashboard/home/HomeSearchSection.jsx";
import { LocationAccessOverlay } from "../components/home/LocationAccessOverlay.jsx";
import { WhereToOverlay } from "../components/home/WhereToOverlay.jsx";
import { LoadScript, GoogleMap, Marker } from "@react-google-maps/api";

const defaultCenter = {
  lat: 4.8156,
  lng: 7.0498,
};

const mapOptions = {
  disableDefaultUI: true,
  zoomControl: false,
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: false,
  styles: [
    { elementType: "geometry", stylers: [{ color: "#f5f6f8" }] },
    { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#6b7280" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#f5f6f8" }] },
    { featureType: "administrative", elementType: "geometry.stroke", stylers: [{ color: "#cfd2d8" }] },
    { featureType: "road", elementType: "geometry", stylers: [{ color: "#ffffff" }] },
    { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#e9e9eb" }] },
    { featureType: "road.highway", elementType: "geometry.fill", stylers: [{ color: "#eaecee" }] },
    { featureType: "water", elementType: "geometry", stylers: [{ color: "#d9e7f7" }] },
    { featureType: "poi", stylers: [{ visibility: "off" }] },
  ],
};

export function DashboardHome() {
  const navigate = useNavigate();
  const [showLocationOverlay, setShowLocationOverlay] = useState(false);
  const [showWhereToOverlay, setShowWhereToOverlay] = useState(false);
  const [coords, setCoords] = useState(null);
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [map, setMap] = useState(null);
  const [locationError, setLocationError] = useState("");
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  useEffect(() => {
    const hasSeenLocation = localStorage.getItem("hasSeenLocationOverlay");
    const storedCoords = localStorage.getItem("pickupLocation") || localStorage.getItem("findhaul:user-coords");
    const storedPickup = localStorage.getItem("pickupLocation") || localStorage.getItem("findhaul:pickup-location");
    const storedDropoff = localStorage.getItem("dropoffLocation") || localStorage.getItem("findhaul:dropoff-location");

    if (storedCoords) {
      try {
        setCoords(JSON.parse(storedCoords));
      } catch {
        // ignore invalid data
      }
    }

    if (storedPickup) {
      setPickup(storedPickup);
    }

    if (storedDropoff) {
      setDropoff(storedDropoff);
    }

    if (hasSeenLocation) {
      setShowWhereToOverlay(true);
    } else {
      setShowLocationOverlay(true);
    }
  }, []);

  useEffect(() => {
    if (coords && map) {
      map.panTo(coords);
      map.setZoom(15);
    }
  }, [coords, map]);

  const handleLocationAllow = () => {
    setLocationError("");
    setIsGettingLocation(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userCoords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        setCoords(userCoords);
        setPickup("Current Location");
        localStorage.setItem("findhaul:user-coords", JSON.stringify(userCoords));
        localStorage.setItem("findhaul:pickup-location", "Current Location");
        localStorage.setItem("hasSeenLocationOverlay", "true");
        setShowLocationOverlay(false);
        setShowWhereToOverlay(true);
        setIsGettingLocation(false);
      },
      (error) => {
        const message =
          error.code === error.PERMISSION_DENIED
            ? "Location permission denied. You can still enter pickup manually."
            : error.code === error.POSITION_UNAVAILABLE
            ? "Location unavailable. Please try again or enter pickup manually."
            : error.code === error.TIMEOUT
            ? "Location request timed out. Please try again."
            : "Unable to get location. Please try again.";

        setLocationError(message);
        setIsGettingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
      }
    );
  };

  const handleRequestTransport = () => {
    localStorage.setItem("pickupLocation", pickup);
    localStorage.setItem("dropoffLocation", dropoff);
    localStorage.setItem("findhaul:pickup-location", pickup);
    localStorage.setItem("findhaul:dropoff-location", dropoff);
    console.log("Saved route", { pickup, dropoff, coords });
    setShowWhereToOverlay(false);
    navigate("/route-selection");
  };

  const handleSearchClick = () => {
    if (coords) {
      setShowWhereToOverlay(true);
      return;
    }
    setShowLocationOverlay(true);
  };

  return (
    <MainDashboardLayout>
      <div className="min-h-screen ">
        {/* Header */}
        {/* <div className="flex items-center justify-between p-4 border-4 border-black sticky">
          <AppLogo size="sm" showText={false} className='border ' />
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 border border-slate-200 shadow-sm" />
        </div> */}

        <div className="relative">
          <AppLogo size="sm" showText={false} className=' size-12 absolute z-10 m-3 rounded-full bg-white ' />


        </div>

        <div className="h-screen w-full overflow-hidden rounded-none">
          <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_API_KEY}>
            <GoogleMap
              mapContainerStyle={{ width: "100%", height: "100%" }}
              center={coords ?? defaultCenter}
              zoom={coords ? 15 : 13}
              options={mapOptions}
              onLoad={(mapInstance) => setMap(mapInstance)}
            >
              {coords && <Marker position={coords} />}
            </GoogleMap>
          </LoadScript>
        </div>

      
      </div>

      {/* Overlays */}
      <LocationAccessOverlay
        isOpen={showLocationOverlay}
        onClose={() => {
          setShowLocationOverlay(false);
          setShowWhereToOverlay(true);
        }}
        onAllow={handleLocationAllow}
        isLoading={isGettingLocation}
        error={locationError}
      />
      <WhereToOverlay
        isOpen={showWhereToOverlay}
        onClose={() => setShowWhereToOverlay(false)}
        onRequestTransport={handleRequestTransport}
        pickup={pickup}
        dropoff={dropoff}
        onPickupChange={setPickup}
        onDropoffChange={setDropoff}
      />
    </MainDashboardLayout>
  );
}
