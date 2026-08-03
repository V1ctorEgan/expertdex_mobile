import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { MainDashboardLayout } from "../../../dashboard/layouts/MainDashboardLayout.jsx";
import { LocationAccessOverlay } from "../components/home/LocationAccessOverlay.jsx";
import { WhereToOverlay } from "../components/home/WhereToOverlay.jsx";
import { DriverSearchOverlay } from "../components/home/DriverSearchOverlay.jsx";
import { GoogleMap, Marker, DirectionsRenderer } from "@react-google-maps/api";
import { useGoogleMaps } from "../../../hooks/useGoogleMaps.js";
import { MapLoader, MapError } from "../../../components/mapcomponent/MapLoader.jsx";
import {
  RIDE_STATES,
  MOCK_DRIVER,
  consumeJustPaid,
  createRideFromBooking,
  saveActiveRide,
  getActiveRide,
  clearActiveRide,
  mockSearchDriver,
  mockCancelRide,
  mockConfirmJobDone,
  mockDisputeJob,
} from "../services/ride/rideService.js";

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

const PICKUP_MARKER_ICON = {
  url:
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="48" viewBox="0 0 40 48">
        <circle cx="20" cy="20" r="18" fill="#002A98" stroke="white" stroke-width="3"/>
        <circle cx="20" cy="20" r="7" fill="#00d4aa"/>
        <polygon points="20,44 12,28 28,28" fill="#002A98"/>
      </svg>
    `),
  scaledSize: { width: 40, height: 48 },
  anchor: { x: 20, y: 48 },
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
  anchor: { x: 20, y: 48 },
};

const DRIVER_MARKER_ICON = {
  url:
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="48" viewBox="0 0 40 48">
        <circle cx="20" cy="20" r="18" fill="#FF9500" stroke="white" stroke-width="3"/>
        <path d="M12 20 L18 25 L28 15" stroke="white" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <polygon points="20,44 12,28 28,28" fill="#FF9500"/>
      </svg>
    `),
  scaledSize: { width: 40, height: 48 },
  anchor: { x: 20, y: 48 },
};

const LS = {
  get: (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set: (key, val) => {
    try {
      localStorage.setItem(key, val);
    } catch {}
  },
  getJSON: (key) => {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : null;
    } catch {
      return null;
    }
  },
  setJSON: (key, val) => {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  },
};

export function DashboardHome() {
  const navigate = useNavigate();
  const { isLoaded, loadError } = useGoogleMaps();

  const [showLocationOverlay, setShowLocationOverlay] = useState(false);
  const [showWhereToOverlay, setShowWhereToOverlay] = useState(false);
  const [showDriverOverlay, setShowDriverOverlay] = useState(false);

  const [pickupCoords, setPickupCoords] = useState(null);
  const [dropoffCoords, setDropoffCoords] = useState(null);
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");

  const [map, setMap] = useState(null);
  const [directions, setDirections] = useState(null);

  const [rideState, setRideState] = useState(RIDE_STATES.IDLE);
  const [activeRide, setActiveRide] = useState(null);
  const [driver, setDriver] = useState(null);
  const [driverDistanceKm, setDriverDistanceKm] = useState(0);
  const [completionMessage, setCompletionMessage] = useState("");


  const searchAbortRef = useRef(null);
  const enRouteTimerRef = useRef(null);

  const startDriverSearch = useCallback(() => {
    const ride = createRideFromBooking();
    saveActiveRide(ride);
    setActiveRide(ride);
    setRideState(RIDE_STATES.SEARCHING);
    setShowWhereToOverlay(false);
    setShowDriverOverlay(true);
    setDriver(null);
    setDriverDistanceKm(0);
    setCompletionMessage("");

    mockSearchDriver(4000).then((foundDriver) => {
      const updated = {
        ...ride,
        state: RIDE_STATES.DRIVER_FOUND,
        driver: foundDriver,
      };
      saveActiveRide(updated);
      setActiveRide(updated);
      setDriver(foundDriver);
      setRideState(RIDE_STATES.IN_PROGRESS);

      let km = 0;
      enRouteTimerRef.current = setInterval(() => {
        km = Math.min(km + 0.2, 1.2);
        setDriverDistanceKm(km);
        saveActiveRide({ ...updated, driverDistanceKm: km });
      }, 2500);
    });
  }, []);

  const resetRideFlow = useCallback(() => {
    if (enRouteTimerRef.current) clearInterval(enRouteTimerRef.current);
    clearActiveRide();
    setRideState(RIDE_STATES.IDLE);
    setActiveRide(null);
    setDriver(null);
    setDriverDistanceKm(0);
    setShowDriverOverlay(false);
    setShowWhereToOverlay(true);
    setCompletionMessage("");
  }, []);

  useEffect(() => {
    const savedCoords = LS.getJSON("findhaul:user-coords");
    const savedPickup = LS.get("findhaul:pickup-location");
    const savedDropoff = LS.get("findhaul:dropoff-location");
    const savedDropoffCoords = LS.getJSON("findhaul:dropoff-coords");
    const existingRide = getActiveRide();

    if (savedDropoff) setDropoff(savedDropoff);
    if (savedDropoffCoords) setDropoffCoords(savedDropoffCoords);

    if (consumeJustPaid()) {
      if (savedCoords) setPickupCoords(savedCoords);
      if (savedPickup) setPickup(savedPickup);
      startDriverSearch();
      return;
    }

    if (
      existingRide &&
      existingRide.state !== RIDE_STATES.COMPLETED &&
      existingRide.state !== RIDE_STATES.CANCELLED
    ) {
      setActiveRide(existingRide);
      setRideState(existingRide.state);
      setDriver(existingRide.driver || null);
      setDriverDistanceKm(existingRide.driverDistanceKm || 0);
      if (savedCoords) setPickupCoords(savedCoords);
      if (savedPickup) setPickup(savedPickup);
      setShowDriverOverlay(true);
      setShowWhereToOverlay(false);
      return;
    }

    if (savedCoords && savedPickup) {
      setPickupCoords(savedCoords);
      setPickup(savedPickup);
      setShowWhereToOverlay(true);

      // added so just remove the place 
      console.log("♻️  Pickup restored from storage:", {
        lat:   savedCoords.lat,
        lng:   savedCoords.lng,
        place: savedPickup,
      });
      
    } else {
      setShowLocationOverlay(true);
    }
  }, [startDriverSearch]);

  useEffect(() => {
    return () => {
      if (enRouteTimerRef.current) clearInterval(enRouteTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (pickupCoords && map) {
      map.panTo(pickupCoords);
      map.setZoom(15);
    }
  }, [pickupCoords, map]);

  useEffect(() => {
    if (!isLoaded || !pickupCoords || !dropoffCoords || !window.google?.maps) {
      setDirections(null);
      return;
    }

    const svc = new window.google.maps.DirectionsService();
    svc.route(
      {
        origin: pickupCoords,
        destination: dropoffCoords,
        travelMode: window.google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (status === "OK") {
          setDirections(result);
          if (map) {
            const bounds = new window.google.maps.LatLngBounds();
            bounds.extend(pickupCoords);
            bounds.extend(dropoffCoords);
            if (driver?.location) bounds.extend(driver.location);
            map.fitBounds(bounds, { top: 80, right: 40, bottom: 320, left: 40 });
          }
        } else {
          console.warn("Directions failed:", status);
        }
      }
    );
  }, [pickupCoords, dropoffCoords, map, isLoaded, driver]);

  const handleLocationResolved = useCallback(({ coords, address }) => {
    setPickupCoords(coords);
    setPickup(address);
    LS.setJSON("findhaul:user-coords", coords);
    LS.set("findhaul:pickup-location", address);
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
  }, []);

  const handleDropoffSelect = useCallback(({ coords: c, address: a }) => {
    setDropoffCoords(c);
    setDropoff(a);
    LS.setJSON("findhaul:dropoff-coords", c);
    LS.set("findhaul:dropoff-location", a);
  }, []);

  const handleRequestTransport = useCallback(() => {
    LS.set("findhaul:pickup-location", pickup);
    LS.set("findhaul:dropoff-location", dropoff);
    setShowWhereToOverlay(false);
    navigate("/route-selection");
  }, [pickup, dropoff, navigate]);

  const handleCancelRide = useCallback(
    (acceptFee) => {
      if (enRouteTimerRef.current) clearInterval(enRouteTimerRef.current);
      mockCancelRide(activeRide, acceptFee);
      resetRideFlow();
    },
    [activeRide, resetRideFlow]
  );

  const handleStartAnotherJob = useCallback(() => {
    if (enRouteTimerRef.current) clearInterval(enRouteTimerRef.current);
    clearActiveRide();
    setRideState(RIDE_STATES.IDLE);
    setActiveRide(null);
    setDriver(null);
    setDriverDistanceKm(0);
    setShowDriverOverlay(false);
    setShowWhereToOverlay(true);
    navigate("/route-selection");
  }, [navigate]);

  const handleSimulateDriverFinished = useCallback(() => {
    if (enRouteTimerRef.current) clearInterval(enRouteTimerRef.current);
    const updated = {
      ...activeRide,
      state: RIDE_STATES.AWAITING_CONFIRMATION,
    };
    saveActiveRide(updated);
    setActiveRide(updated);
    setRideState(RIDE_STATES.AWAITING_CONFIRMATION);
  }, [activeRide]);

  const handleConfirmJobDone = useCallback(() => {
    mockConfirmJobDone(activeRide);
    setCompletionMessage("Payment released to driver. Thanks for using FINDHAUL!");
    resetRideFlow();
  }, [activeRide, resetRideFlow]);

  const handleDisputeJob = useCallback(() => {
    mockDisputeJob(activeRide);
    setCompletionMessage("We have notified support. Your payment is on hold.");
    resetRideFlow();
  }, [activeRide, resetRideFlow]);

  const showRoute = rideState !== RIDE_STATES.IDLE && rideState !== RIDE_STATES.SEARCHING;

  return (
    <MainDashboardLayout>
      <div className="absolute inset-0 z-0">
        {!isLoaded && !loadError && <MapLoader />}
        {loadError && <MapError error={loadError} />}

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
            {driver?.location && showRoute && (
              <Marker position={driver.location} icon={DRIVER_MARKER_ICON} title="Driver" />
            )}
            {directions && showRoute && (
              <DirectionsRenderer
                directions={directions}
                options={{
                  suppressMarkers: false,
                  polylineOptions: {
                    strokeColor: "#002A98",
                    strokeWeight: 5,
                    strokeOpacity: 0.85,
                  },
                }}
              />
            )}
          </GoogleMap>
        )}
      </div>

      {completionMessage && (
        <div className="fixed left-0 right-0 top-4 z-[55] mx-auto max-w-md px-4">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white px-4 py-3 text-sm font-medium text-[#111827] shadow-lg">
            {completionMessage}
          </div>
        </div>
      )}

      {isLoaded && (
        <>
          <LocationAccessOverlay
            isOpen={showLocationOverlay}
            onClose={handleLocationClose}
            onLocationResolved={handleLocationResolved}
          />
          <WhereToOverlay
            isOpen={showWhereToOverlay && rideState === RIDE_STATES.IDLE}
            onClose={() => setShowWhereToOverlay(false)}
            onRequestTransport={handleRequestTransport}
            pickup={pickup}
            dropoff={dropoff}
            onPickupChange={setPickup}
            onDropoffChange={setDropoff}
            onPickupSelect={handlePickupSelect}
            onDropoffSelect={handleDropoffSelect}
          />
          <DriverSearchOverlay
            isOpen={showDriverOverlay}
            rideState={rideState}
            ride={activeRide}
            driver={driver}
            driverDistanceKm={driverDistanceKm}
            onCancelRide={handleCancelRide}
            onStartAnotherJob={handleStartAnotherJob}
            onConfirmJobDone={handleConfirmJobDone}
            onDisputeJob={handleDisputeJob}
            onSimulateDriverFinished={handleSimulateDriverFinished}
          />
        </>
      )}
    </MainDashboardLayout>
  );
}

export default DashboardHome;
