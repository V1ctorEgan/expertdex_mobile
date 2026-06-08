import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GoogleMap, Marker } from "@react-google-maps/api";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { GhostButton } from "../../../components/ui/GhostButton.jsx";
import { BellDotIcon, Phone, X } from "lucide-react";
import { watchPosition, clearWatch } from "../../../services/driver/index.js";
import { buildRoute } from "../../../services/driver/routeService.js";
import { AppLogo } from "../../../components/common/AppLogo.jsx";

/**
 * DriverDashboardHome — Main driver operational dashboard.
 * - Full-screen map with geolocation tracking
 * - Draggable bottom sheet for job requests (WhereToOverlay style)
 * - Map always visible behind overlays
 */
export function DriverDashboardHome() {
  const [isOnline, setIsOnline] = useState(false);
  const [earningsToday] = useState(2450.5);
  const [driverPosition, setDriverPosition] = useState(null);
  const [watchId, setWatchId] = useState(null);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [locationGranted, setLocationGranted] = useState(false);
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
      pickupCoords: { latitude: 4.7969, longitude: 7.0498 },
      dropoffCoords: { latitude: 4.8270, longitude: 7.1020 },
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
      pickupCoords: { latitude: 4.8156, longitude: 7.0498 },
      dropoffCoords: { latitude: 4.8410, longitude: 7.0630 },
    },
  ]);
  const [selectedRequest, setSelectedRequest] = useState(null);

  // Sheet drag state
  const collapsedH = 38; // only handle visible when collapsed
  const expandedMaxRef = { current: 500 };
  const [sheetState, setSheetState] = useState("collapsed");
  const [sheetHeight, setSheetHeight] = useState(collapsedH);
  const startHeightRef = { current: collapsedH };

  const defaultCenter = { lat: 4.8156, lng: 7.0498 };
  const mapOptions = {
    disableDefaultUI: true,
    clickableIcons: false,
    zoomControl: true,
    streetViewControl: false,
    mapTypeControl: false,
  };

  // Check if location was previously granted
  useEffect(() => {
    const hasGrantedLocation = localStorage.getItem("driverLocationGranted");
    if (hasGrantedLocation === "true") {
      setLocationGranted(true);
    } else {
      setShowLocationModal(true);
    }
  }, []);

  // Initialize geolocation watching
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

  const handleAccept = (request) => {
    console.log("Job accepted", request);
    const driverCoords = driverPosition || {
      latitude: parseFloat(localStorage.getItem("driverLat")) || null,
      longitude: parseFloat(localStorage.getItem("driverLng")) || null,
    };
    if (driverCoords && driverCoords.latitude && driverCoords.longitude) {
      console.log("Current position:", driverCoords);
    }

    if (request.pickupCoords && request.dropoffCoords) {
      const route = buildRoute(request.pickupCoords, request.dropoffCoords, request.pickup, request.dropoff);
      console.log("Route built:", route);
    }

    setAcceptedJob(request);
    setNearbyRequests(nearbyRequests.filter((r) => r.id !== request.id));
    setSelectedRequest(null);
    setSheetState("expanded");
  };

  const handleReject = (request) => {
    console.log("Job rejected", request);
    setNearbyRequests(nearbyRequests.filter((r) => r.id !== request.id));
    if (selectedRequest?.id === request.id) {
      setSelectedRequest(null);
    }
  };

  const handleCall = (phone) => {
    console.log("Call customer", phone);
  };

  // Sheet drag handlers
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const handleToggleExpand = () => {
    if (sheetState === "collapsed") {
      setSheetState("expanded");
      setSheetHeight(expandedMaxRef.current || 500);
    }
  };

  const onHandleDragStart = () => {
    startHeightRef.current = sheetHeight;
  };

  const onHandleDrag = (_event, info) => {
    const deltaY = info.offset.y;
    const next = clamp(startHeightRef.current - deltaY, collapsedH, expandedMaxRef.current || 700);
    setSheetHeight(next);
  };

  const onHandleDragEnd = (_event, info) => {
    const next = clamp(startHeightRef.current - info.offset.y, collapsedH, expandedMaxRef.current || 700);
    const middle = collapsedH + (expandedMaxRef.current - collapsedH) * 0.45;
    const nextState = info.velocity.y > 200 || next < middle ? "collapsed" : "expanded";
    setSheetState(nextState);
    setSheetHeight(nextState === "collapsed" ? collapsedH : expandedMaxRef.current || 700);
  };

  const contentVisible = sheetHeight > collapsedH + 20;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-slate-100">

       <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-4 py-3   ">
                <AppLogo 
                  size="sm" 
                  showText={false} 
                  className="size-8 bg-white  rounded-full shadow-xs" 
                />
                <BellDotIcon 
                  className="h-7 w-7 p-1 rounded-full bg-white hover:bg-slate-200 cursor-pointer" 
                />
              </div>

              
      {/* Fullscreen Map Background - Layer 0 */}
      
      
      <div className="absolute inset-0">
        <GoogleMap
          mapContainerStyle={{ width: "100%", height: "100%" }}
          center={
            acceptedJob && driverPosition
              ? { lat: driverPosition.latitude, lng: driverPosition.longitude }
              : driverPosition
              ? { lat: driverPosition.latitude, lng: driverPosition.longitude }
              : defaultCenter
          }
          zoom={acceptedJob ? 13 : 12}
          options={mapOptions}
        >
          {driverPosition && !acceptedJob && (
            <Marker
              position={{ lat: driverPosition.latitude, lng: driverPosition.longitude }}
              title="Your Location"
            />
          )}
          {acceptedJob && (
            <>
              <Marker
                position={{
                  lat: acceptedJob.pickupCoords.latitude,
                  lng: acceptedJob.pickupCoords.longitude,
                }}
                title="Pickup Location"
              />
              <Marker
                position={{
                  lat: acceptedJob.dropoffCoords.latitude,
                  lng: acceptedJob.dropoffCoords.longitude,
                }}
                title="Dropoff Location"
              />
            </>
          )}
        </GoogleMap>
      </div>

      {/* Location Permission Modal */}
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

              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold text-(--color-text-primary)">
                  Enable Location Access
                </h2>
                <p className="text-sm text-(--color-text-secondary) leading-relaxed">
                  FINDHAUL needs your location to match you with nearby jobs and track deliveries in real-time.
                </p>
              </div>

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

      {/* Fixed Top Navbar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="absolute top-0 left-0 right-0 z-50 border-b border-white/20 bg-white/95 backdrop-blur px-4 py-4 shadow-sm"
      >
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div>

            {/* i dont know if i like this to be my navbar because the driver wont want his earnings shared so i want it removed and welcome name and the toggle online and the let the notication icon be at the sheet and let be bling or if the sheet is collasped let it open to notify that there is job or how you want to make the ui good .  */}
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-(--color-text-secondary)">
              Today's Earnings
            </p>
            <h1 className="text-2xl font-bold text-(--color-primary)">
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
                ? "bg-(--color-primary) text-white shadow-lg"
                : "border border-(--color-border) bg-white text-(--color-text-secondary)"
            }`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                isOnline ? "bg-white animate-pulse" : "bg-(--color-border)"
              }`}
            />
            {isOnline ? "Online" : "Offline"}
          </motion.button>
        </div>
      </motion.div>

      {/* Draggable Bottom Sheet - WhereToOverlay Style */}
      <AnimatePresence>
        {(nearbyRequests.length > 0 || acceptedJob) && (
          <motion.div
            initial={{ height: collapsedH }}
            animate={{ height: sheetHeight }}
            exit={{ height: collapsedH }}
            transition={{ type: "spring", damping: 26, stiffness: 240 }}
            className="fixed inset-x-0 z-50 mx-auto max-w-md overflow-hidden rounded-t-3xl bg-white shadow-[0_24px_60px_-30px_rgba(17,24,39,0.18)]"
            style={{ bottom:70 }}
          >
            <div className="flex h-full flex-col">
              <motion.div
                drag="y"
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={0}
                dragMomentum={false}
                onTap={handleToggleExpand}
                onDragStart={onHandleDragStart}
                onDrag={onHandleDrag}
                onDragEnd={onHandleDragEnd}
                className="relative z-10 cursor-grab px-5 pt-4"
              >
                <div className="mb-3 flex items-center justify-center">
                  <div className="h-1.5 w-14 rounded-full bg-slate-300" />
                </div>
              </motion.div>

              <div className="flex-1 min-h-0 overflow-hidden transition-all duration-200">
                <div
                  className={`h-full ${
                    contentVisible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                  } transition-opacity duration-200 overflow-y-auto`}
                >
                  {!acceptedJob && nearbyRequests.length === 0 ? (
                    <div className="px-5 pb-6 flex items-center justify-center h-full">
                      <div className="text-center">
                        <p className="text-lg font-semibold text-(--color-text-primary)">No active jobs</p>
                        <p className="text-sm text-(--color-text-secondary) mt-1">Check back soon for new deliveries</p>
                      </div>
                    </div>
                  ) : acceptedJob ? (
                    <div className="px-5 pb-6 space-y-4">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.32em] text-(--color-text-secondary)">
                          Active Job
                        </p>
                        <h2 className="text-2xl font-bold text-(--color-text-primary) mt-2">
                          {acceptedJob.pickup} → {acceptedJob.dropoff}
                        </h2>
                      </div>

                      <div className="rounded-3xl border border-(--color-border) bg-slate-50 p-4">
                        <p className="text-sm font-semibold text-(--color-text-primary)">
                          Customer: {acceptedJob.customerName}
                        </p>
                        <p className="text-xs text-(--color-text-secondary) mt-1">{acceptedJob.customerPhone}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-2xl border border-(--color-border) bg-white p-3">
                          <p className="text-xs text-(--color-text-secondary)">Distance</p>
                          <p className="text-lg font-bold text-(--color-primary) mt-1">{acceptedJob.distance} km</p>
                        </div>
                        <div className="rounded-2xl border border-(--color-border) bg-white p-3">
                          <p className="text-xs text-(--color-text-secondary)">ETA</p>
                          <p className="text-lg font-bold text-(--color-primary) mt-1">{acceptedJob.pickupETA}</p>
                        </div>
                      </div>

                      <div className="rounded-3xl border border-(--color-border) bg-gradient-to-br from-blue-50 to-white p-4">
                        <p className="text-xs uppercase tracking-[0.12em] text-(--color-text-secondary)">Fare</p>
                        <p className="text-2xl font-bold text-(--color-primary) mt-2">
                          ₦{acceptedJob.amount.toLocaleString()}
                        </p>
                      </div>

                      <div className="flex gap-3 pt-2">
                        <GhostButton
                          className="flex-1 rounded-3xl"
                          onClick={() => handleCall(acceptedJob.customerPhone)}
                        >
                          Call
                        </GhostButton>
                        <PrimaryButton
                          className="flex-1 rounded-3xl"
                          onClick={() => {
                            console.log("Complete trip", acceptedJob);
                            setAcceptedJob(null);
                            setSheetState("collapsed");
                          }}
                        >
                          Complete
                        </PrimaryButton>
                      </div>
                    </div>
                  ) : (
                    <div className="px-5 pb-6 space-y-3">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.32em] text-(--color-text-secondary)">
                          Available Jobs
                        </p>
                        <h2 className="text-2xl font-bold text-(--color-text-primary) mt-2">
                          {nearbyRequests.length} request{nearbyRequests.length !== 1 ? "s" : ""}
                        </h2>
                      </div>

                      {nearbyRequests.map((request) => (
                        <motion.button
                          key={request.id}
                          type="button"
                          onClick={() => setSelectedRequest(request)}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full text-left rounded-3xl border-2 border-(--color-border) bg-white p-4 transition"
                        >
                          <div className="space-y-2">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <p className="text-xs font-bold uppercase text-(--color-primary)">
                                  {request.vehicleType} • TAP FOR DETAILS
                                </p>
                                <p className="text-sm font-semibold text-(--color-text-primary) mt-1">
                                  {request.pickup} → {request.dropoff}
                                </p>
                              </div>
                              <p className="text-lg font-bold text-(--color-primary)">
                                ₦{request.amount.toLocaleString()}
                              </p>
                            </div>
                            <div className="flex items-center justify-between text-xs text-(--color-text-secondary)">
                              <span>{request.distance} km • {request.pickupETA}</span>
                              <span className="font-semibold text-green-600">● Available</span>
                            </div>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Request Detail Modal */}
      {selectedRequest && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-60 bg-black/50 flex items-end"
          onClick={() => setSelectedRequest(null)}
        >
          <motion.div
            initial={{ y: 400 }}
            animate={{ y: 0 }}
            exit={{ y: 400 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full rounded-t-4xl border border-(--color-border) bg-white p-6 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-(--color-text-primary)">
                {selectedRequest.vehicleType} Requested
              </h2>
              <button
                onClick={() => setSelectedRequest(null)}
                className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-(--color-background)"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 max-w-md mx-auto">
              <div className="rounded-2xl border border-(--color-border) bg-slate-50 p-4 space-y-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary)">
                    Pickup Location
                  </p>
                  <p className="text-sm font-semibold text-(--color-text-primary) mt-1">
                    {selectedRequest.pickup}
                  </p>
                </div>
                <div className="border-l-2 border-dashed border-(--color-border) pl-3 ml-0">
                  <p className="text-xs text-(--color-text-secondary)">ETA: {selectedRequest.pickupETA}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary)">
                    Dropoff Location
                  </p>
                  <p className="text-sm font-semibold text-(--color-text-primary) mt-1">
                    {selectedRequest.dropoff}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-(--color-border) bg-white p-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary)">
                    Distance
                  </p>
                  <p className="text-xl font-bold text-(--color-primary) mt-1">{selectedRequest.distance} km</p>
                </div>
                <div className="rounded-2xl border border-(--color-border) bg-white p-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary)">
                    Duration
                  </p>
                  <p className="text-xl font-bold text-(--color-primary) mt-1">{selectedRequest.tripDuration}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-(--color-border) bg-gradient-to-br from-blue-50 to-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-(--color-text-secondary)">
                  Trip Fare
                </p>
                <p className="text-3xl font-bold text-(--color-primary) mt-2">
                  ₦{selectedRequest.amount.toLocaleString()}
                </p>
              </div>

              <div className="rounded-2xl border border-(--color-border) bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary) mb-2">
                  Parcel Type
                </p>
                <p className="text-sm font-semibold text-(--color-text-primary)">
                  {selectedRequest.parcelType}
                </p>
              </div>

              <div className="rounded-2xl border border-(--color-border) bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary) mb-2">
                  Customer
                </p>
                <p className="text-sm font-semibold text-(--color-text-primary)">
                  {selectedRequest.customerName}
                </p>
                <p className="text-xs text-(--color-text-secondary) mt-1">{selectedRequest.customerPhone}</p>
              </div>

              <div className="flex gap-3 pt-2">
                <GhostButton
                  type="button"
                  className="flex-1 rounded-3xl flex items-center justify-center gap-2"
                  onClick={() => handleCall(selectedRequest.customerPhone)}
                >
                  <Phone className="h-4 w-4" />
                  Call Customer
                </GhostButton>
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
                  onClick={() => {
                    handleAccept(selectedRequest);
                    setSelectedRequest(null);
                  }}
                >
                  Accept
                </PrimaryButton>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
