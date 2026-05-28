import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { GhostButton } from "../../../components/ui/GhostButton.jsx";
import { Phone, X } from "lucide-react";
import { watchPosition, clearWatch } from "../../../services/driver/index.js";

/**
 * DriverDashboardHome — Main driver operational dashboard.
 * - Full-screen map with geolocation tracking
 * - Location permission modal on first load
 * - Floating navbar (fixed top, z-50)
 * - Bottom sheet overlay for job requests (z-10)
 * - Request detail modal (z-30)
 * - Map always visible behind overlays
 * - Accept/Reject/Call actions with console.log
 */
export function DriverDashboardHome() {
  const [isOnline, setIsOnline] = useState(false);
  const [earningsToday] = useState(2450.5);
  const [driverPosition, setDriverPosition] = useState(null);
  const [watchId, setWatchId] = useState(null);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [locationGranted, setLocationGranted] = useState(false);
  const [sheetY, setSheetY] = useState(0); // Track sheet Y position (0 = expanded, positive = collapsed)
  const [isDraggingSheet, setIsDraggingSheet] = useState(false);
  const [sheetStartY, setSheetStartY] = useState(0);
  const sheetMaxCollapse = 400; // How far down user can drag before sheet collapses
  const [acceptedJob, setAcceptedJob] = useState(null);
  const [nearbyRequests, setNearbyRequests] = useState([
    {
      id: 1,
      vehicleType: "Mini Van",
      pickup: "Choba",
      dropoff: "Eneka",
      distance: 8.2,
      pickupETA: "4 mins",
      tripDuration: "22 mins",
      amount: 60000,
      parcelType: "Fragile Goods",
      customerName: "Ifeanyi",
      customerPhone: "+234 803 000 0000",
    },
    {
      id: 2,
      vehicleType: "Standard Van",
      pickup: "Port Harcourt",
      dropoff: "Obio-Akpor",
      distance: 12.5,
      pickupETA: "8 mins",
      tripDuration: "35 mins",
      amount: 85000,
      parcelType: "General Cargo",
      customerName: "Amaka",
      customerPhone: "+234 805 000 0000",
    },
  ]);
  const [selectedRequest, setSelectedRequest] = useState(null);

  // Check if location was previously granted
  useEffect(() => {
    const hasGrantedLocation = localStorage.getItem("driverLocationGranted");
    if (hasGrantedLocation === "true") {
      setLocationGranted(true);
    } else {
      setShowLocationModal(true);
    }
  }, []);

  // Initialize geolocation watching (only after permission granted)
  useEffect(() => {
    if (!locationGranted) return;

    const id = watchPosition(
      (position) => {
        setDriverPosition(position);
        localStorage.setItem("driverLat", position.latitude);
        localStorage.setItem("driverLng", position.longitude);
      },
      (error) => {
        console.error("Geolocation error:", error);
      }
    );
    setWatchId(id);

    return () => {
      if (id !== null) {
        clearWatch(id);
      }
    };
  }, [locationGranted]);

  const handleAllowLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          console.log("Driver location", { lat: latitude, lng: longitude });
          localStorage.setItem("driverLat", latitude);
          localStorage.setItem("driverLng", longitude);
          localStorage.setItem("driverLocationGranted", "true");
          setLocationGranted(true);
          setShowLocationModal(false);
        },
        (error) => {
          console.error("Location permission denied:", error);
          setShowLocationModal(false);
        }
      );
    } else {
      console.error("Geolocation not supported");
      setShowLocationModal(false);
    }
  };

  const handleMaybeLater = () => {
    setShowLocationModal(false);
  };

  // Sheet drag handlers
  const handleSheetPointerMove = (e) => {
    if (!isDraggingSheet) return;
    const diff = e.clientY - sheetStartY;
    if (diff > 0) {
      setSheetY(Math.min(diff, sheetMaxCollapse));
    } else {
      setSheetY(0);
    }
  };

  const handleSheetPointerUp = () => {
    if (!isDraggingSheet) return;
    setIsDraggingSheet(false);
    if (sheetY > sheetMaxCollapse / 2) {
      setSheetY(sheetMaxCollapse);
    } else {
      setSheetY(0);
    }
  };

  useEffect(() => {
    if (!isDraggingSheet) return;

    window.addEventListener("pointermove", handleSheetPointerMove);
    window.addEventListener("pointerup", handleSheetPointerUp);
    return () => {
      window.removeEventListener("pointermove", handleSheetPointerMove);
      window.removeEventListener("pointerup", handleSheetPointerUp);
    };
  }, [isDraggingSheet, sheetStartY, sheetY]);

  const handleAccept = (request) => {
    console.log("Job accepted", request);
    if (driverPosition) {
      console.log("Current position:", driverPosition);
    }
    setAcceptedJob(request);
    setNearbyRequests(nearbyRequests.filter((r) => r.id !== request.id));
    setSelectedRequest(request);
  };

  const handleReject = (request) => {
    console.log("Job rejected", request);
    setNearbyRequests(nearbyRequests.filter((r) => r.id !== request.id));
    setSelectedRequest(null);
  };

  const handleCall = (phone) => {
    console.log("Call customer", phone);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-slate-100">
      {/* Fullscreen Map Background - Layer 0 */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-100 flex items-center justify-center">
        <div className="text-center text-(--color-text-secondary)">
          <p className="text-sm">Maps Integration Ready</p>
          <p className="text-xs mt-1">
            {driverPosition
              ? `Position: ${driverPosition.latitude.toFixed(4)}, ${driverPosition.longitude.toFixed(4)}`
              : "Acquiring location..."}
          </p>
        </div>
      </div>

      {/* Location Permission Modal - Layer 40 (above everything) */}
      <AnimatePresence>
        {showLocationModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-full max-w-md rounded-3xl bg-white p-6 shadow-lg space-y-6"
            >
              {/* Icon */}
              <div className="flex justify-center">
                <div className="h-16 w-16 rounded-full bg-blue-50 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-(--color-primary)"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
              </div>

              {/* Content */}
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold text-(--color-text-primary)">
                  Enable Location Access
                </h2>
                <p className="text-sm text-(--color-text-secondary) leading-relaxed">
                  FINDHAUL needs your location to match you with nearby jobs and track deliveries in real-time.
                </p>
              </div>

              {/* Buttons */}
              <div className="space-y-3">
                <PrimaryButton
                  type="button"
                  className="w-full rounded-3xl"
                  onClick={handleAllowLocation}
                >
                  Allow Location
                </PrimaryButton>
                <GhostButton
                  type="button"
                  className="w-full rounded-3xl"
                  onClick={handleMaybeLater}
                >
                  Maybe Later
                </GhostButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed Top Navbar - Layer 50 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="absolute top-0 left-0 right-0 z-50 border-b border-white/20 bg-white/95 backdrop-blur px-4 py-4 shadow-sm"
      >
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--color-text-secondary)]">
              Today's Earnings
            </p>
            <h1 className="text-2xl font-bold text-[color:var(--color-primary)]">
              ₦{earningsToday.toLocaleString()}
            </h1>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setIsOnline(!isOnline);
              console.log("Online status:", !isOnline);
            }}
            className={`flex items-center gap-2 rounded-full px-4 py-2 font-semibold transition ${
              isOnline
                ? "bg-[color:var(--color-primary)] text-white shadow-lg"
                : "border border-[color:var(--color-border)] bg-white text-[color:var(--color-text-secondary)]"
            }`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                isOnline ? "bg-white animate-pulse" : "bg-[color:var(--color-border)]"
              }`}
            />
            {isOnline ? "Online" : "Offline"}
          </motion.button>
        </div>
      </motion.div>

      {/* Job Requests Bottom Sheet - Layer 10 */}
      {nearbyRequests.length > 0 && !selectedRequest && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="absolute bottom-0 left-0 right-0 z-10 max-h-[60vh] rounded-t-4xl border border-[color:var(--color-border)] bg-white shadow-lg overflow-hidden"
          style={{ transform: `translateY(${sheetY}px)` }}
        >
          {/* Draggable Handle */}
          <div
            className="sheet-handle flex justify-center py-3 border-b border-[color:var(--color-border)] touch-none"
            onPointerDown={(event) => {
              setIsDraggingSheet(true);
              setSheetStartY(event.clientY);
            }}
          >
            <div className="h-1.5 w-12 rounded-full bg-[color:var(--color-border)]" />
          </div>

          {/* Scrollable Content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="overflow-y-auto px-4 py-4 space-y-3 max-h-[calc(60vh-60px)]"
          >
            {nearbyRequests.map((request, idx) => (
              <motion.button
                key={request.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                onClick={() => setSelectedRequest(request)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full rounded-3xl border-2 border-transparent bg-slate-50 p-4 text-left transition hover:border-[color:var(--color-primary)]"
              >
                {/* Pulsing indicator for new requests */}
                <div className="absolute top-4 right-4 h-3 w-3 rounded-full bg-[color:var(--color-primary)] animate-pulse" />

                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.08em] text-[color:var(--color-primary)]">
                        {request.vehicleType} • TAP TO ACCEPT
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[color:var(--color-text-primary)]">
                        {request.pickup} → {request.dropoff}
                      </p>
                      <p className="text-xs text-[color:var(--color-text-secondary)] mt-2">
                        Customer: {request.customerName}
                      </p>
                    </div>
                    <p className="text-lg font-bold text-[color:var(--color-primary)]">₦{request.amount.toLocaleString()}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded-lg bg-blue-50 p-2">
                      <p className="text-[color:var(--color-text-secondary)]">Distance</p>
                      <p className="font-bold text-[color:var(--color-primary)]">{request.distance} km</p>
                    </div>
                    <div className="rounded-lg bg-blue-50 p-2">
                      <p className="text-[color:var(--color-text-secondary)]">Pickup ETA</p>
                      <p className="font-bold text-[color:var(--color-primary)]">{request.pickupETA}</p>
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </motion.div>
      )}

      {/* "No Jobs" Message - Layer 10 */}
      {nearbyRequests.length === 0 && !selectedRequest && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="absolute bottom-0 left-0 right-0 z-10 rounded-t-4xl border border-[color:var(--color-border)] bg-white p-6 shadow-lg text-center"
        >
          <p className="text-lg font-semibold text-[color:var(--color-text-primary)]">No active jobs</p>
          <p className="text-sm text-[color:var(--color-text-secondary)] mt-1">Check back soon for new deliveries</p>
        </motion.div>
      )}

      {/* Request Detail Bottom Sheet - Layer 30 */}
      {selectedRequest && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-30 bg-black/50 flex items-end"
          onClick={() => setSelectedRequest(null)}
        >
          <motion.div
            initial={{ y: 400 }}
            animate={{ y: 0 }}
            exit={{ y: 400 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full rounded-t-4xl border border-[color:var(--color-border)] bg-white p-6 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-[color:var(--color-text-primary)]">
                {selectedRequest.vehicleType} Requested
              </h2>
              <button
                onClick={() => setSelectedRequest(null)}
                className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-[color:var(--color-background)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 max-w-md mx-auto">
              {/* Route Summary */}
              <div className="rounded-2xl border border-[color:var(--color-border)] bg-slate-50 p-4 space-y-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--color-text-secondary)]">
                    Pickup Location
                  </p>
                  <p className="text-sm font-semibold text-[color:var(--color-text-primary)] mt-1">
                    {selectedRequest.pickup}
                  </p>
                </div>
                <div className="border-l-2 border-dashed border-[color:var(--color-border)] pl-3 ml-0">
                  <p className="text-xs text-[color:var(--color-text-secondary)]">ETA: {selectedRequest.pickupETA}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--color-text-secondary)]">
                    Dropoff Location
                  </p>
                  <p className="text-sm font-semibold text-[color:var(--color-text-primary)] mt-1">
                    {selectedRequest.dropoff}
                  </p>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[color:var(--color-border)] bg-white p-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--color-text-secondary)]">
                    Distance
                  </p>
                  <p className="text-xl font-bold text-[color:var(--color-primary)] mt-1">{selectedRequest.distance} km</p>
                </div>
                <div className="rounded-2xl border border-[color:var(--color-border)] bg-white p-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--color-text-secondary)]">
                    Duration
                  </p>
                  <p className="text-xl font-bold text-[color:var(--color-primary)] mt-1">{selectedRequest.tripDuration}</p>
                </div>
              </div>

              {/* Fare */}
              <div className="rounded-2xl border border-[color:var(--color-border)] bg-gradient-to-br from-blue-50 to-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--color-text-secondary)]">
                  Trip Fare
                </p>
                <p className="text-3xl font-bold text-[color:var(--color-primary)] mt-2">
                  ₦{selectedRequest.amount.toLocaleString()}
                </p>
              </div>

              {/* Parcel Info */}
              <div className="rounded-2xl border border-[color:var(--color-border)] bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--color-text-secondary)] mb-2">
                  Parcel Type
                </p>
                <p className="text-sm font-semibold text-[color:var(--color-text-primary)]">
                  {selectedRequest.parcelType}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <GhostButton
                  type="button"
                  className="flex-1 rounded-3xl flex items-center justify-center gap-2"
                  onClick={() => handleCall(selectedRequest.customerPhone)}
                >
                  <Phone className="h-4 w-4" />
                  Call Customer
                </GhostButton>
                {acceptedJob && acceptedJob.id === selectedRequest.id ? (
                  <PrimaryButton
                    type="button"
                    className="flex-1 rounded-3xl"
                    onClick={() => {
                      console.log("Cancel trip", selectedRequest);
                      setAcceptedJob(null);
                      setSelectedRequest(null);
                    }}
                  >
                    Cancel Trip
                  </PrimaryButton>
                ) : (
                  <>
                    <GhostButton
                      type="button"
                      className="flex-1 rounded-3xl"
                      onClick={() => handleReject(selectedRequest)}
                    >
                      Reject
                    </GhostButton>
                    <PrimaryButton
                      type="button"
                      className="flex-1 rounded-3xl"
                      onClick={() => handleAccept(selectedRequest)}
                    >
                      Accept
                    </PrimaryButton>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
