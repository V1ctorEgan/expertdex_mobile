import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { MainDashboardLayout } from "../../../dashboard/layouts/MainDashboardLayout.jsx";
import { LocationAccessOverlay } from "../components/home/LocationAccessOverlay.jsx";
import { WhereToOverlay } from "../components/home/WhereToOverlay.jsx";
import { GoogleMap, Marker, DirectionsRenderer } from "@react-google-maps/api";

// ─── Constants ────────────────────────────────────────────────────────────────
const DEFAULT_CENTER = { lat: 4.8156, lng: 7.0498 };

// 100vw / 100vh so the map always fills the full physical screen
const MAP_CONTAINER_STYLE = { width: "100%", height: "100%" };

const MAP_OPTIONS = {
  disableDefaultUI: true,
  zoomControl: false,
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: false,
  clickableIcons: false,
  gestureHandling: "greedy", // single-finger pan on mobile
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

// ─── localStorage helpers ─────────────────────────────────────────────────────
const LS = {
  get:     (key)      => { try { return localStorage.getItem(key); } catch { return null; } },
  set:     (key, val) => { try { localStorage.setItem(key, val); }   catch {} },
  getJSON: (key)      => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch { return null; } },
  setJSON: (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} },
};

// ─── Component ────────────────────────────────────────────────────────────────
export function DashboardHome() {
  const navigate = useNavigate();

  const [showLocationOverlay, setShowLocationOverlay] = useState(false);
  const [showWhereToOverlay,  setShowWhereToOverlay]  = useState(false);

  const [pickupCoords,  setPickupCoords]  = useState(null);
  const [dropoffCoords, setDropoffCoords] = useState(null);
  const [pickup,  setPickup]  = useState("");
  const [dropoff, setDropoff] = useState("");

  const [map,        setMap]        = useState(null);
  const [directions, setDirections] = useState(null);

  // ── Restore saved state on mount ──────────────────────────────────────────
  useEffect(() => {
    const savedPickupCoords  = LS.getJSON("findhaul:user-coords");
    const savedDropoffCoords = LS.getJSON("findhaul:dropoff-coords");
    const savedPickup        = LS.get("findhaul:pickup-location");
    const savedDropoff       = LS.get("findhaul:dropoff-location");

    if (savedPickupCoords)  setPickupCoords(savedPickupCoords);
    if (savedDropoffCoords) setDropoffCoords(savedDropoffCoords);
    if (savedPickup)        setPickup(savedPickup);
    if (savedDropoff)       setDropoff(savedDropoff);

    // Always prompt location each session so pickup stays current.
    // Change to `if (!savedPickupCoords)` for first-time-only prompt.
    setShowLocationOverlay(true);
  }, []);

  // ── Pan map when pickup coords arrive ─────────────────────────────────────
  useEffect(() => {
    if (pickupCoords && map) {
      map.panTo(pickupCoords);
      map.setZoom(15);
    }
  }, [pickupCoords, map]);

  // ── Draw route when both coords are ready ─────────────────────────────────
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
    LS.setJSON("findhaul:user-coords", c);
    LS.set("findhaul:pickup-location", a);
    console.log("📍 Pickup:", { lat: c.lat, lng: c.lng, place: a });
  }, []);

  const handleDropoffSelect = useCallback(({ coords: c, address: a }) => {
    setDropoffCoords(c);
    setDropoff(a);
    LS.setJSON("findhaul:dropoff-coords", c);
    LS.set("findhaul:dropoff-location", a);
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

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <MainDashboardLayout>
      {/*
        ┌─────────────────────────────────────────────────────────┐
        │  LAYOUT STRATEGY                                        │
        │                                                         │
        │  The map div uses position:fixed + inset-0.            │
        │  This tears it out of the normal document flow and      │
        │  out of any scrolling parent completely.                │
        │  The bottom nav in MainDashboardLayout must have        │
        │  position:fixed + z-index higher than z-10 to sit       │
        │  visually on top of the map without moving it.          │
        │                                                         │
        │  Overlays use z-40 / z-50 so they float above both.    │
        └─────────────────────────────────────────────────────────┘
      */}

      {/* ── Map: fixed to viewport, never scrolls, never shifts ─────────── */}
      <div
        style={{
          position: "fixed",
          top:      0,
          left:     0,
          right:    0,
          bottom:   0,
          zIndex:   0,
        }}
      >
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
      </div>

      {/* ── Overlays float above the fixed map ──────────────────────────── */}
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
    </MainDashboardLayout>
  );
}
