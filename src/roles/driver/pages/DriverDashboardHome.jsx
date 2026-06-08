import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { BellDot, Bell } from "lucide-react";
import { GoogleMap, Marker, DirectionsRenderer } from "@react-google-maps/api";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { DriverLocationOverlay } from "../components/DriverLocationOverlay.jsx";
import { DriverJobSheet } from "../components/DriverJobSheet.jsx";
import { useGoogleMaps } from "../../../hooks/useGoogleMaps.js";
import { MapLoader, MapError } from "../../../components/mapcomponent/MapLoader.jsx";
import { DriverDashboardLayout } from "../layouts/DriverDashboardLayout.jsx";

// ─── Constants ────────────────────────────────────────────────────────────────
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

// ─── Mock data — replace with real API/WebSocket calls ───────────────────────
// TODO: Replace with WebSocket subscription to /driver/jobs
const MOCK_JOBS = [
  {
    id: "job_001",
    vehicleType: "Mini Van",
    pickup: "Choba",
    dropoff: "Eneka",
    distance: 8.2,
    pickupETA: "4 mins",
    tripDuration: "22 mins",
    amount: 60000,
    parcelType: "Fragile Goods",
    customerName: "Ifeanyi O.",
    customerPhone: "+234 803 000 0000",
    pickupCoords:  { lat: 4.7969, lng: 7.0498 },
    dropoffCoords: { lat: 4.8270, lng: 7.1020 },
  },
  {
    id: "job_002",
    vehicleType: "Standard Van",
    pickup: "Port Harcourt",
    dropoff: "Obio-Akpor",
    distance: 12.5,
    pickupETA: "8 mins",
    tripDuration: "35 mins",
    amount: 85000,
    parcelType: "General Cargo",
    customerName: "Amaka N.",
    customerPhone: "+234 805 000 0000",
    pickupCoords:  { lat: 4.8156, lng: 7.0498 },
    dropoffCoords: { lat: 4.8410, lng: 7.0630 },
  },
];

// ─── Storage helpers ──────────────────────────────────────────────────────────
const LS = {
  get:     (key)      => { try { return localStorage.getItem(key); }                                     catch { return null; } },
  set:     (key, val) => { try { localStorage.setItem(key, val); }                                       catch {} },
  getJSON: (key)      => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch { return null; } },
  setJSON: (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); }                       catch {} },
};

// ─── Driver marker icon (truck) ───────────────────────────────────────────────
const DRIVER_MARKER_ICON = {
  url:
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44">
        <circle cx="22" cy="22" r="20" fill="#002A98" stroke="white" stroke-width="3"/>
        <text x="22" y="28" text-anchor="middle" font-size="18" fill="white">🚛</text>
      </svg>
    `),
  scaledSize: { width: 44, height: 44 },
  anchor:     { x: 22, y: 22 },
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

// ─── Component ────────────────────────────────────────────────────────────────
export function DriverDashboardHome() {
  const { isLoaded, loadError } = useGoogleMaps();

  // ── Online/offline ────────────────────────────────────────────────────────
  const [isOnline, setIsOnline] = useState(false);

  // ── Location overlay ──────────────────────────────────────────────────────
  const [showLocationOverlay, setShowLocationOverlay] = useState(false);
  const [driverCoords, setDriverCoords] = useState(null); // { lat, lng }

  // ── Jobs ──────────────────────────────────────────────────────────────────
  // jobState: "idle" | "active" | "pending"
  const [jobs,      setJobs]      = useState(MOCK_JOBS); // TODO: replace with WebSocket feed
  const [activeJob, setActiveJob] = useState(null);
  const [jobState,  setJobState]  = useState("idle");

  // ── Notifications (red bell) ──────────────────────────────────────────────
  const hasNewJobs = jobState === "idle" && jobs.length > 0;

  // ── Map + directions ──────────────────────────────────────────────────────
  const [map,        setMap]        = useState(null);
  const [directions, setDirections] = useState(null);

  // ── Location watch ref ────────────────────────────────────────────────────
  const watchIdRef = useRef(null);

  // ── Earnings (mock) ───────────────────────────────────────────────────────
  const [earningsToday] = useState(24500);

  // ── On mount: decide whether to show location overlay ────────────────────
  useEffect(() => {
    const granted = LS.get("driverLocationGranted") === "true";
    const savedLat = parseFloat(LS.get("driverLat"));
    const savedLng = parseFloat(LS.get("driverLng"));

    if (granted && savedLat && savedLng) {
      // Already has location — restore silently
      setDriverCoords({ lat: savedLat, lng: savedLng });
      startWatchingPosition();
    } else {
      // First time — show overlay
      setShowLocationOverlay(true);
    }
  }, []);

  // ── Start watching driver position ────────────────────────────────────────
  const startWatchingPosition = useCallback(() => {
    if (!navigator.geolocation) return;
    if (watchIdRef.current !== null) return; // already watching

    const id = navigator.geolocation.watchPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setDriverCoords(coords);
        LS.set("driverLat", coords.lat);
        LS.set("driverLng", coords.lng);

        // TODO: Send live coords to backend so customer can track driver
        // Example: api.post("/driver/location", { lat: coords.lat, lng: coords.lng })
        console.log("📡 Driver location update:", coords);
      },
      (err) => console.warn("Watch position error:", err),
      { enableHighAccuracy: true, maximumAge: 5000 }
    );
    watchIdRef.current = id;
  }, []);

  useEffect(() => {
    return () => {
      // Cleanup position watcher on unmount
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

  // ── Pan map when driver coords arrive ─────────────────────────────────────
  useEffect(() => {
    if (driverCoords && map && !activeJob) {
      map.panTo(driverCoords);
      map.setZoom(14);
    }
  }, [driverCoords, map, activeJob]);

  // ── Draw route when driver accepts a job ─────────────────────────────────
  useEffect(() => {
    if (!activeJob || !isLoaded) {
      setDirections(null);
      return;
    }

    const origin = driverCoords ?? DEFAULT_CENTER;
    const svc    = new window.google.maps.DirectionsService();

    svc.route(
      {
        origin,
        destination: activeJob.dropoffCoords,
        waypoints:   [{ location: activeJob.pickupCoords, stopover: true }],
        travelMode:  window.google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (status === "OK") {
          setDirections(result);

          // Log full route info — same pattern as passenger side
          const leg = result.routes[0]?.legs[0];
          if (leg) {
            console.log("🗺️ Driver route:", {
              driver_lat:    origin.lat,
              driver_lng:    origin.lng,
              pickup_lat:    activeJob.pickupCoords.lat,
              pickup_lng:    activeJob.pickupCoords.lng,
              dropoff_lat:   activeJob.dropoffCoords.lat,
              dropoff_lng:   activeJob.dropoffCoords.lng,
              distance_m:    leg.distance?.value,
              distance_text: leg.distance?.text,
              duration_s:    leg.duration?.value,
              duration_text: leg.duration?.text,
            });
          }

          if (map) {
            const bounds = new window.google.maps.LatLngBounds();
            bounds.extend(origin);
            bounds.extend(activeJob.pickupCoords);
            bounds.extend(activeJob.dropoffCoords);
            map.fitBounds(bounds, { top: 100, right: 40, bottom: 280, left: 40 });
          }
        } else {
          console.warn("❌ Driver directions failed:", status);
        }
      }
    );
  }, [activeJob, driverCoords, map, isLoaded]);

  // ── Callbacks ─────────────────────────────────────────────────────────────
  const handleLocationResolved = useCallback(({ coords }) => {
    setDriverCoords(coords);
    setShowLocationOverlay(false);
    startWatchingPosition();
  }, [startWatchingPosition]);

  const handleLocationClose = useCallback(() => {
    setShowLocationOverlay(false);
  }, []);

  const handleAccept = useCallback((job) => {
    // TODO: POST /driver/jobs/:id/accept
    console.log("✅ Job accepted:", job.id);
    setActiveJob(job);
    setJobs([]);          // driver can only work one job — clear the list
    setJobState("active");
  }, []);

  const handleReject = useCallback((job) => {
    // TODO: POST /driver/jobs/:id/reject
    console.log("❌ Job rejected:", job.id);
    setJobs((prev) => prev.filter((j) => j.id !== job.id));
  }, []);

  const handleComplete = useCallback(() => {
    // TODO: POST /driver/jobs/:id/complete
    console.log("🏁 Job marked complete:", activeJob?.id);
    setJobState("pending");
    // TODO: Backend notifies customer → customer confirms → payment released
    // When customer confirms, backend sends ws event → call handleJobConfirmed()
  }, [activeJob]);

  // TODO: Call this when backend sends "customer_confirmed" WebSocket event
  const handleJobConfirmed = useCallback(() => {
    console.log("💰 Payment released for job:", activeJob?.id);
    setActiveJob(null);
    setJobState("idle");
    setDirections(null);
    // Optionally refresh jobs: setJobs(await fetchNearbyJobs())
  }, [activeJob]);

  const handleCall = useCallback((phone) => {
    // TODO: integrate with calling SDK or tel: link
    console.log("📞 Calling:", phone);
    window.location.href = `tel:${phone}`;
  }, []);

  const handleToggleOnline = useCallback(() => {
    const next = !isOnline;
    setIsOnline(next);
    console.log("🔄 Driver status:", next ? "ONLINE" : "OFFLINE");
    // TODO: POST /driver/status { online: next }
    if (next && !driverCoords) {
      setShowLocationOverlay(true);
    }
  }, [isOnline, driverCoords]);

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <DriverDashboardLayout>
      {/* Map — absolute inset-0 inside the layout's fixed container */}
      <div className="absolute inset-0 z-0">
        {!isLoaded && !loadError && <MapLoader />}
        {loadError && <MapError error={loadError} />}

        {isLoaded && (
          <GoogleMap
            mapContainerStyle={MAP_CONTAINER_STYLE}
            center={driverCoords ?? DEFAULT_CENTER}
            zoom={14}
            options={MAP_OPTIONS}
            onLoad={(m) => setMap(m)}
          >
            {/* Driver marker */}
            {driverCoords && (
              <Marker position={driverCoords} icon={DRIVER_MARKER_ICON} title="Your location" />
            )}

            {/* Pickup + dropoff markers (no active route yet) */}
            {activeJob && !directions && (
              <>
                <Marker position={activeJob.pickupCoords}  icon={PICKUP_MARKER_ICON}  title="Pickup" />
                <Marker position={activeJob.dropoffCoords} icon={DROPOFF_MARKER_ICON} title="Drop-off" />
              </>
            )}

            {/* Route polyline */}
            {directions && (
              <DirectionsRenderer
                directions={directions}
                options={{
                  suppressMarkers: false,
                  polylineOptions: {
                    strokeColor:   "#002A98",
                    strokeWeight:  5,
                    strokeOpacity: 0.85,
                  },
                }}
              />
            )}
          </GoogleMap>
        )}
      </div>

      {/* ── Top navbar ───────────────────────────────────────────────────── */}
      {isLoaded && (
        <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md">
            <AppLogo size="sm" showText={false} />
          </div>

          <div className="flex items-center gap-2">
            {/* Online/Offline toggle */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleToggleOnline}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold shadow-md transition-all ${
                isOnline
                  ? "bg-emerald-500 text-white"
                  : "bg-white text-slate-500 border border-slate-200"
              }`}
            >
              <span className={`h-2 w-2 rounded-full transition-all ${
                isOnline ? "bg-white animate-pulse" : "bg-slate-400"
              }`} />
              {isOnline ? "Online" : "Offline"}
            </motion.button>

            {/* Notification bell — glows red when jobs are available */}
            <div className="relative">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md">
                {hasNewJobs ? (
                  <BellDot className="h-5 w-5 text-red-500" />
                ) : (
                  <Bell className="h-5 w-5 text-slate-500" />
                )}
              </div>
              {hasNewJobs && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white"
                >
                  {jobs.length}
                </motion.span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Earnings pill (only when online) ─────────────────────────────── */}
      {isLoaded && isOnline && jobState === "idle" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-16 left-4 z-30 rounded-2xl bg-white px-4 py-2 shadow-md"
        >
          <p className="text-xs text-slate-400">Today</p>
          <p className="text-base font-bold text-[#002A98]">₦{earningsToday.toLocaleString()}</p>
        </motion.div>
      )}

      {/* ── Location overlay (same pattern as passenger side) ────────────── */}
      {isLoaded && (
        <DriverLocationOverlay
          isOpen={showLocationOverlay}
          onClose={handleLocationClose}
          onLocationResolved={handleLocationResolved}
        />
      )}

      {/* ── Job sheet — only visible when online ─────────────────────────── */}
      {isLoaded && (
        <DriverJobSheet
          isOpen={isOnline || jobState !== "idle"}
          jobs={jobs}
          activeJob={activeJob}
          jobState={jobState}
          onAccept={handleAccept}
          onReject={handleReject}
          onComplete={handleComplete}
          onCall={handleCall}
        />
      )}
    </DriverDashboardLayout>
  );
}
