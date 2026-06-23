import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { MainDashboardLayout } from "../../../dashboard/layouts/MainDashboardLayout.jsx";
import { LocationAccessOverlay } from "../components/home/LocationAccessOverlay.jsx";
import { WhereToOverlay } from "../components/home/WhereToOverlay.jsx";
import { GoogleMap, Marker, DirectionsRenderer } from "@react-google-maps/api";
import { useGoogleMaps } from "../../../hooks/useGoogleMaps.js";
import { MapLoader, MapError } from '../../../components/mapcomponent/MapLoader.jsx';
import { PrimaryButton } from '../../../components/ui/PrimaryButton.jsx';
import { Phone, AlertTriangle, CheckCircle } from 'lucide-react';
// import { AppLogo } from "../../../components/common/AppLogo.jsx";
// import { BellDotIcon } from "lucide-react";

const DEFAULT_CENTER = { lat: 4.8156, lng: 7.0498 };
const MAP_CONTAINER_STYLE = { width: "100%", height: "100%" };

const MAP_OPTIONS = {
  disableDefaultUI: true,
  zoomControl: false,
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: false,
  clickableIcons: false,
  gestureHandling: "greedy",
  styles: [
    { elementType: "geometry",           stylers: [{ color: "#f5f6f8" }] },
    { elementType: "labels.icon",        stylers: [{ visibility: "off" }] },
    { elementType: "labels.text.fill",   stylers: [{ color: "#6b7280" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#f5f6f8" }] },
    { featureType: "administrative", elementType: "geometry.stroke", stylers: [{ color: "#cfd2d8" }] },
    { featureType: "road",           elementType: "geometry",        stylers: [{ color: "#ffffff" }] },
    { featureType: "road",           elementType: "geometry.stroke", stylers: [{ color: "#e9e9eb" }] },
    { featureType: "road.highway",   elementType: "geometry.fill",   stylers: [{ color: "#eaecee" }] },
    { featureType: "water",          elementType: "geometry",        stylers: [{ color: "#d9e7f7" }] },
    { featureType: "poi",            stylers: [{ visibility: "off" }] },
  ],
};

const PICKUP_MARKER_ICON = {
  url:
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="48" viewBox="0 0 40 48">
        <circle cx="20" cy="20" r="18" fill="#1a1a2e" stroke="white" stroke-width="3"/>
        <circle cx="20" cy="20" r="7" fill="#00d4aa"/>
        <polygon points="20,44 12,28 28,28" fill="#1a1a2e"/>
      </svg>
    `),
  scaledSize: { width: 40, height: 48 },
  anchor:     { x: 20, y: 48 },
};

const DROPOFF_MARKER_ICON = {
  url:
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="48" viewBox="0 0 40 48">
        <circle cx="20" cy="20" r="18" fill="#e63946" stroke="white" stroke-width="3"/>
        <rect x="13" y="13" width="14" height="14" rx="2" fill="white"/>
        <polygon points="20,44 12,28 28,28" fill="#e63946"/>
      </svg>
    `),
  scaledSize: { width: 40, height: 48 },
  anchor:     { x: 20, y: 48 },
};

const DRIVER_MARKER_ICON = {
  url:
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="48" viewBox="0 0 40 48">
        <circle cx="20" cy="20" r="18" fill="#002A98" stroke="white" stroke-width="3"/>
        <path d="M12 20 L18 25 L28 15" stroke="white" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <polygon points="20,44 12,28 28,28" fill="#002A98"/>
      </svg>
    `),
  scaledSize: { width: 40, height: 48 },
  anchor:     { x: 20, y: 48 },
};

// Mock driver data for demo
const MOCK_DRIVER = {
  name: "Chidi Okeke",
  rating: "4.9",
  trips: "234",
  vehicle: "Toyota Hilux",
  plate: "ABC 123DE",
  eta: "5 mins",
  distance: "1.2 km",
  phone: "+2348012345678",
  location: { lat: 4.8196, lng: 7.0458 },
};

const LS = {
  get:     (key)      => { try { return localStorage.getItem(key); }                                     catch { return null; } },
  set:     (key, val) => { try { localStorage.setItem(key, val); }                                       catch {} },
  getJSON: (key)      => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch { return null; } },
  setJSON: (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); }                       catch {} },
};

export function DashboardHome() {
  const navigate = useNavigate();

  // ── Load Google Maps script (only on this page, not the whole app) ────────
  const { isLoaded, loadError } = useGoogleMaps();

  const [showLocationOverlay, setShowLocationOverlay] = useState(false);
  const [showWhereToOverlay,  setShowWhereToOverlay]  = useState(false);

  const [pickupCoords,  setPickupCoords]  = useState(null);
  const [dropoffCoords, setDropoffCoords] = useState(null);
  const [pickup,  setPickup]  = useState("");
  const [dropoff, setDropoff] = useState("");

  const [map,        setMap]        = useState(null);
  const [directions, setDirections] = useState(null);

  // Driver flow states
  const [rideState, setRideState] = useState("idle"); // idle | searching | driverFound | jobDone
  const [driver, setDriver] = useState(MOCK_DRIVER);
  const [showCancelPopup, setShowCancelPopup] = useState(false);
  const [searchTimeLeft, setSearchTimeLeft] = useState(120);
  const searchTimeoutRef = useRef(null);

  // ── On mount: check localStorage → decide which overlay to show ───────────
  useEffect(() => {
    const savedCoords        = LS.getJSON("findhaul:user-coords");
    const savedPickup        = LS.get("findhaul:pickup-location");
    const savedDropoff       = LS.get("findhaul:dropoff-location");
    const savedDropoffCoords = LS.getJSON("findhaul:dropoff-coords");

    if (savedDropoff)       setDropoff(savedDropoff);
    if (savedDropoffCoords) setDropoffCoords(savedDropoffCoords);

    if (savedCoords && savedPickup) {
      // Has saved location — restore silently, skip the overlay
      setPickupCoords(savedCoords);
      setPickup(savedPickup);
      setShowWhereToOverlay(true);
      console.log("♻️  Pickup restored from storage:", {
        lat:   savedCoords.lat,
        lng:   savedCoords.lng,
        place: savedPickup,
      });
    } else {
      // No saved location — prompt the user to turn on location
      setShowLocationOverlay(true);
    }
  }, []);

  // ── Pan map to pickup coords ──────────────────────────────────────────────
  useEffect(() => {
    if (pickupCoords && map) {
      map.panTo(pickupCoords);
      map.setZoom(15);
    }
  }, [pickupCoords, map]);

  // ── Draw route when both coords exist ────────────────────────────────────
  useEffect(() => {
    if (!pickupCoords || !dropoffCoords) {
      setDirections(null);
      return;
    }
    const svc = new window.google.maps.DirectionsService();
    svc.route(
      {
        origin:      pickupCoords,
        destination: dropoffCoords,
        travelMode:  window.google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (status === "OK") {
          setDirections(result);
          const leg = result.routes[0]?.legs[0];
          if (leg) {
            console.log("🗺️ Route — send to backend:", {
              pickup_lat:    pickupCoords.lat,
              pickup_lng:    pickupCoords.lng,
              dropoff_lat:   dropoffCoords.lat,
              dropoff_lng:   dropoffCoords.lng,
              distance_m:    leg.distance?.value,
              distance_text: leg.distance?.text,
              duration_s:    leg.duration?.value,
              duration_text: leg.duration?.text,
            });
          }
          if (map) {
            const bounds = new window.google.maps.LatLngBounds();
            bounds.extend(pickupCoords);
            bounds.extend(dropoffCoords);
            map.fitBounds(bounds, { top: 80, right: 40, bottom: 260, left: 40 });
          }
        } else {
          console.warn("❌ Directions failed:", status);
        }
      }
    );
  }, [pickupCoords, dropoffCoords, map]);

  // ── Callbacks ─────────────────────────────────────────────────────────────
  const handleLocationResolved = useCallback(({ coords, address }) => {
    setPickupCoords(coords);
    setPickup(address);
    LS.setJSON("findhaul:user-coords",  coords);
    LS.set("findhaul:pickup-location",  address);
    setShowLocationOverlay(false);
    setShowWhereToOverlay(true);
  }, []);

  const handleLocationClose = useCallback(() => {
    setShowLocationOverlay(false);
    setShowWhereToOverlay(true);
  }, []);

  const handlePickupSelect = useCallback(({ coords: c, address: a }) => {
    setPickupCoords(c);
    setPickup(a);
    LS.setJSON("findhaul:user-coords",  c);
    LS.set("findhaul:pickup-location",  a);
    console.log("📍 Pickup:", { lat: c.lat, lng: c.lng, place: a });
  }, []);

  const handleDropoffSelect = useCallback(({ coords: c, address: a }) => {
    setDropoffCoords(c);
    setDropoff(a);
    LS.setJSON("findhaul:dropoff-coords", c);
    LS.set("findhaul:dropoff-location",   a);
    console.log("🏁 Dropoff:", { lat: c.lat, lng: c.lng, place: a });
  }, []);

  const handleRequestTransport = useCallback(() => {
    const payload = {
      pickup:  { address: pickup,  lat: pickupCoords?.lat,  lng: pickupCoords?.lng  },
      dropoff: { address: dropoff, lat: dropoffCoords?.lat, lng: dropoffCoords?.lng },
    };
    console.log("🚀 Payload for backend:", payload);
    LS.set("findhaul:pickup-location",  pickup);
    LS.set("findhaul:dropoff-location", dropoff);
    setShowWhereToOverlay(false);
    navigate("/route-selection");
  }, [pickup, dropoff, pickupCoords, dropoffCoords, navigate]);

  return (
    <MainDashboardLayout>
      <div className="absolute inset-0 z-0">
        
           {/* <div className="fixed top-0 left-0 right-0 z-30 flex bg-white items-center justify-between px-4 py-3   ">
                <AppLogo 
                  size="sm" 
                  showText={false} 
                  className="size-8 bg-white  rounded-full shadow-xs" 
                />
                <BellDotIcon 
                  className="h-7 w-7 p-1 rounded-full bg-white hover:bg-slate-200 cursor-pointer" 
                />
              </div> */}

        {/* ── Custom loading state — shown while Maps JS fetches ─────────── */}
        {!isLoaded && !loadError && <MapLoader />}

        {/* ── Error state — shown if Maps JS fails to load ───────────────── */}
        {loadError && <MapError error={loadError} />}

        {/* ── Map — only rendered once the script is ready ──────────────── */}
        {isLoaded && (
          
          <GoogleMap
            mapContainerStyle={MAP_CONTAINER_STYLE}
            center={pickupCoords ?? DEFAULT_CENTER}
            zoom={pickupCoords ? 15 : 13}
            options={MAP_OPTIONS}
            onLoad={(m) => setMap(m)}
          >
            {pickupCoords && !directions && (
              <Marker position={pickupCoords} icon={PICKUP_MARKER_ICON} title="Pickup" />
            )}
            {dropoffCoords && !directions && (
              <Marker position={dropoffCoords} icon={DROPOFF_MARKER_ICON} title="Drop-off" />
            )}
            {directions && (
              <DirectionsRenderer
                directions={directions}
                options={{
                  suppressMarkers: false,
                  polylineOptions: {
                    strokeColor:   "#1a1a2e",
                    strokeWeight:  5,
                    strokeOpacity: 0.85,
                  },
                }}
              />
            )}
          </GoogleMap>
        )}
      </div>

      {/* Overlays — only meaningful once map script is loaded */}
      {isLoaded && (
        <>
          <LocationAccessOverlay
            isOpen={showLocationOverlay}
            onClose={handleLocationClose}
            onLocationResolved={handleLocationResolved}
          />
          <WhereToOverlay
            isOpen={showWhereToOverlay}
            onClose={() => setShowWhereToOverlay(false)}
            onRequestTransport={handleRequestTransport}
            pickup={pickup}
            dropoff={dropoff}
            onPickupChange={setPickup}
            onDropoffChange={setDropoff}
            onPickupSelect={handlePickupSelect}
            onDropoffSelect={handleDropoffSelect}
          />
        </>
      )}
    </MainDashboardLayout>
  );
}
