import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { BellDotIcon , BellDot, BellPlus,Bell,BellElectric } from "lucide-react";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { MainDashboardLayout } from "../../../dashboard/layouts/MainDashboardLayout.jsx";
import { LocationAccessOverlay } from "../components/home/LocationAccessOverlay.jsx";
import { WhereToOverlay } from "../components/home/WhereToOverlay.jsx";
import {
  GoogleMap,
  Marker,
  DirectionsRenderer,
} from "@react-google-maps/api";

const defaultCenter = { lat: 4.8156, lng: 7.0498 };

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

const pickupMarkerIcon = {
  url: "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="48" viewBox="0 0 40 48">
      <circle cx="20" cy="20" r="18" fill="#1a1a2e" stroke="white" stroke-width="3"/>
      <circle cx="20" cy="20" r="7" fill="#00d4aa"/>
      <polygon points="20,44 12,28 28,28" fill="#1a1a2e"/>
    </svg>
  `),
  scaledSize: { width: 40, height: 48 },
  anchor: { x: 20, y: 48 },
};

const dropoffMarkerIcon = {
  url: "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="48" viewBox="0 0 40 48">
      <circle cx="20" cy="20" r="18" fill="#e63946" stroke="white" stroke-width="3"/>
      <rect x="13" y="13" width="14" height="14" rx="2" fill="white"/>
      <polygon points="20,44 12,28 28,28" fill="#e63946"/>
    </svg>
  `),
  scaledSize: { width: 40, height: 48 },
  anchor: { x: 20, y: 48 },
};

export function DashboardHome() {
  const navigate = useNavigate();
  const [showLocationOverlay, setShowLocationOverlay] = useState(false);
  const [showWhereToOverlay, setShowWhereToOverlay] = useState(false);
  const [coords, setCoords] = useState(null);
  const [dropoffCoords, setDropoffCoords] = useState(null);
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [map, setMap] = useState(null);
  const [locationError, setLocationError] = useState("");
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [directions, setDirections] = useState(null);

  useEffect(() => {
    const hasSeenLocation = localStorage.getItem("hasSeenLocationOverlay");
    const storedCoords = localStorage.getItem("findhaul:user-coords");
    const storedPickup = localStorage.getItem("findhaul:pickup-location");
    const storedDropoff = localStorage.getItem("findhaul:dropoff-location");
    const storedDropoffCoords = localStorage.getItem("findhaul:dropoff-coords");

    if (storedCoords) {
      try { setCoords(JSON.parse(storedCoords)); } catch {}
    }
    if (storedDropoffCoords) {
      try { setDropoffCoords(JSON.parse(storedDropoffCoords)); } catch {}
    }
    if (storedPickup) setPickup(storedPickup);
    if (storedDropoff) setDropoff(storedDropoff);

    if (hasSeenLocation) {
      setShowWhereToOverlay(true);
    } else {
      setShowLocationOverlay(true);
    }
  }, []);

  // Pan map when pickup coords change
  useEffect(() => {
    if (coords && map) {
      map.panTo(coords);
      map.setZoom(15);
    }
  }, [coords, map]);

  // Draw route when both coords are available
  useEffect(() => {
    if (!coords || !dropoffCoords) {
      setDirections(null);
      return;
    }

    const directionsService = new window.google.maps.DirectionsService();
    directionsService.route(
      {
        origin: coords,
        destination: dropoffCoords,
        travelMode: window.google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (status === "OK") {
          setDirections(result);
          if (map) {
            const bounds = new window.google.maps.LatLngBounds();
            bounds.extend(coords);
            bounds.extend(dropoffCoords);
            map.fitBounds(bounds, { top: 80, right: 40, bottom: 200, left: 40 });
          }
        }
      }
    );
  }, [coords, dropoffCoords, map]);

  const handleLocationAllow = () => {
    setLocationError("");
    setIsGettingLocation(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userCoords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        const geocoder = new window.google.maps.Geocoder();
        geocoder.geocode({ location: userCoords }, (results, status) => {
          const address =
            status === "OK" && results[0]
              ? results[0].formatted_address
              : "Current Location";

          setCoords(userCoords);
          setPickup(address);
          localStorage.setItem("findhaul:user-coords", JSON.stringify(userCoords));
          localStorage.setItem("findhaul:pickup-location", address);
          localStorage.setItem("hasSeenLocationOverlay", "true");
          setShowLocationOverlay(false);
          setShowWhereToOverlay(true);
          setIsGettingLocation(false);
        });
      },
      (error) => {
        const message =
          error.code === error.PERMISSION_DENIED
            ? "Location permission denied. You can still enter pickup manually."
            : error.code === error.POSITION_UNAVAILABLE
            ? "Location unavailable. Please try again or enter manually."
            : error.code === error.TIMEOUT
            ? "Location request timed out. Please try again."
            : "Unable to get location. Please try again.";

        setLocationError(message);
        setIsGettingLocation(false);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  };

  const handlePickupPlaceSelected = useCallback((location, address) => {
    setCoords(location);
    setPickup(address);
    localStorage.setItem("findhaul:user-coords", JSON.stringify(location));
    localStorage.setItem("findhaul:pickup-location", address);
  }, []);

  const handleDropoffPlaceSelected = useCallback((location, address) => {
    setDropoffCoords(location);
    setDropoff(address);
    localStorage.setItem("findhaul:dropoff-coords", JSON.stringify(location));
    localStorage.setItem("findhaul:dropoff-location", address);
  }, []);

  const handleRequestTransport = () => {
    localStorage.setItem("findhaul:pickup-location", pickup);
    localStorage.setItem("findhaul:dropoff-location", dropoff);
    setShowWhereToOverlay(false);
    navigate("/route-selection");
  };

  return (
    <MainDashboardLayout>
      <div className="flex h-screen w-full flex-col bg-white">
        {/* Fixed Header Navbar - Top */}
        {/* <div className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200 shadow-sm">
          <AppLogo 
            size="sm" 
            showText={false} 
            className="h-10 w-10 bg-slate-100 rounded-lg shadow-xs" 
          />
          <Bell
            className="h-6 w-6 p-1 rounded-lg bg-slate-100 border border-slate-200 hover:bg-slate-200 cursor-pointer" 
          />
        </div> */}

        {/* Fullscreen Map Container */}
        <div className="relative h-full w-full overflow-hidden">
          <GoogleMap
            mapContainerStyle={{ width: "100%", height: "100%" }}
            center={coords ?? defaultCenter}
            zoom={coords ? 15 : 13}
            options={mapOptions}
            onLoad={(mapInstance) => setMap(mapInstance)}
          >
            {coords && !directions && (
              <Marker
                position={coords}
                icon={pickupMarkerIcon}
                title="Pickup location"
              />
            )}

            {dropoffCoords && !directions && (
              <Marker
                position={dropoffCoords}
                icon={dropoffMarkerIcon}
                title="Drop-off location"
              />
            )}

            {directions && (
              <DirectionsRenderer
                directions={directions}
                options={{
                  suppressMarkers: false,
                  polylineOptions: {
                    strokeColor: "#1a1a2e",
                    strokeWeight: 5,
                    strokeOpacity: 0.85,
                  },
                }}
              />
            )}
          </GoogleMap>
        </div>

        {/* Location & WhereTo Overlays */}
        {/* <LocationAccessOverlay
          isOpen={showLocationOverlay}
          onClose={() => {
            setShowLocationOverlay(false);
            setShowWhereToOverlay(true);
          }}
          onAllow={handleLocationAllow}
          isLoading={isGettingLocation}
          error={locationError}
        /> */}

        {/* <WhereToOverlay
          isOpen={showWhereToOverlay}
          onClose={() => setShowWhereToOverlay(false)}
          onRequestTransport={handleRequestTransport}
          pickup={pickup}
          dropoff={dropoff}
          onPickupChange={setPickup}
          onDropoffChange={setDropoff}
          onPickupPlaceSelected={handlePickupPlaceSelected}
          onDropoffPlaceSelected={handleDropoffPlaceSelected}
        /> */}
      </div>
    </MainDashboardLayout>
  );
}