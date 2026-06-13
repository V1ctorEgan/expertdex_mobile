import { useState, useRef, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleMap, Marker, DirectionsRenderer } from "@react-google-maps/api";
import { MapPin, Truck, User, Phone, Search, X } from "lucide-react";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { MOCK_TRACKING_MARKERS, MOCK_DRIVERS, MOCK_VEHICLES } from "../../../data/company/mockData.js";
import { COMPANY_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { useGoogleMaps } from "../../../hooks/useGoogleMaps.js";
import { MapLoader, MapError } from "../../../components/mapcomponent/MapLoader.jsx";

const DEFAULT_CENTER = { lat: 6.5244, lng: 3.3792 }; // Lagos
const MAP_CONTAINER_STYLE = { width: "100%", height: "100%" };

const MAP_OPTIONS = {
  disableDefaultUI: true,
  zoomControl: false,
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: false,
  clickableIcons: false,
  gestureHandling: "greedy",
};

export function CompanyTracking() {
  const navigate = useNavigate();
  const { isLoaded, loadError } = useGoogleMaps();
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [directions, setDirections] = useState(null);
  const [map, setMap] = useState(null);

  const filteredDrivers = MOCK_DRIVERS.filter(
    (driver) =>
      driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.phone.includes(searchQuery)
  );

  const getDriverById = (id) => MOCK_DRIVERS.find((d) => d.id === id);
  const getVehicleByDriverName = (driverName) =>
    MOCK_VEHICLES.find((v) => v.driverName === driverName);
  const getMarkerByDriverId = (driverId) =>
    MOCK_TRACKING_MARKERS.find((m) => m.driverId === driverId);

  const handleDriverSelect = useCallback((driver) => {
    setSelectedDriver(driver);
    const marker = getMarkerByDriverId(driver.id);
    if (marker && map) {
      map.panTo({ lat: marker.lat, lng: marker.lng });
      map.setZoom(14);
    }
    // For demo purposes, if driver is on a job, show fake directions
    if (driver.status === "Active" && isLoaded) {
      const marker = getMarkerByDriverId(driver.id);
      if (marker) {
        const fakeDestination = {
          lat: marker.lat + 0.01,
          lng: marker.lng + 0.01,
        };
        const directionsService = new window.google.maps.DirectionsService();
        directionsService.route(
          {
            origin: { lat: marker.lat, lng: marker.lng },
            destination: fakeDestination,
            travelMode: window.google.maps.TravelMode.DRIVING,
          },
          (result, status) => {
            if (status === "OK") {
              setDirections(result);
            } else {
              setDirections(null);
            }
          }
        );
      }
    } else {
      setDirections(null);
    }
  }, [map, isLoaded]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          Live Tracking
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          Track your drivers and deliveries in real-time
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Map Column */}
        <div className="lg:col-span-2 rounded-2xl bg-[var(--color-surface)] shadow-[var(--shadow-card)] ring-1 ring-[var(--color-border)] overflow-hidden">
          <div className="relative h-[500px] lg:h-[600px]">
            {!isLoaded && !loadError && <MapLoader />}
            {loadError && <MapError error={loadError} />}
            {isLoaded && (
              <GoogleMap
                mapContainerStyle={MAP_CONTAINER_STYLE}
                center={DEFAULT_CENTER}
                zoom={12}
                options={MAP_OPTIONS}
                onLoad={(m) => setMap(m)}
              >
                {MOCK_TRACKING_MARKERS.map((marker) => {
                  const driver = getDriverById(marker.driverId);
                  const isSelected = selectedDriver?.id === driver?.id;
                  return (
                    <Marker
                      key={marker.id}
                      position={{ lat: marker.lat, lng: marker.lng }}
                      onClick={() => driver && handleDriverSelect(driver)}
                      icon={{
                        url: isSelected
                          ? "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
                          : "http://maps.google.com/mapfiles/ms/icons/orange-dot.png",
                      }}
                      title={driver?.name}
                    />
                  );
                })}
                {directions && (
                  <DirectionsRenderer
                    directions={directions}
                    options={{
                      suppressMarkers: true,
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

          {/* Driver Details Card at bottom (for mobile/desktop) */}
          {selectedDriver && (
            <div className="p-4 border-t border-[var(--color-border)]">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <img
                    src={selectedDriver.photo}
                    alt={selectedDriver.name}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-bold text-[var(--color-text-primary)]">
                      {selectedDriver.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <StatusBadge status={selectedDriver.status} />
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedDriver(null)}
                  className="p-2 rounded-lg hover:bg-[var(--color-background)] transition-colors"
                >
                  <X className="h-5 w-5 text-[var(--color-text-secondary)]" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Truck className="h-4 w-4 text-[var(--color-text-secondary)]" />
                    <span className="text-xs text-[var(--color-text-secondary)]">
                      Vehicle
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {(() => {
                      const vehicle = getVehicleByDriverName(selectedDriver.name);
                      return vehicle ? `${vehicle.type} - ${vehicle.plate}` : "Unassigned";
                    })()}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <User className="h-4 w-4 text-[var(--color-text-secondary)]" />
                    <span className="text-xs text-[var(--color-text-secondary)]">
                      Completed Trips
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {selectedDriver.completedTrips}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Phone className="h-4 w-4 text-[var(--color-text-secondary)]" />
                    <span className="text-xs text-[var(--color-text-secondary)]">
                      Phone
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {selectedDriver.phone}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="h-4 w-4 text-[var(--color-text-secondary)]" />
                    <span className="text-xs text-[var(--color-text-secondary)]">
                      Current Location
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {selectedDriver.currentLocation}
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <a
                  href={`tel:${selectedDriver.phone}`}
                  className="flex-1"
                >
                  <Button variant="outline" fullWidth>
                    <Phone className="h-4 w-4 mr-2" />
                    Call Driver
                  </Button>
                </a>
                <Button
                  fullWidth
                  onClick={() =>
                    navigate(COMPANY_ROUTE_PATHS.DRIVER_DETAILS(selectedDriver.id))
                  }
                >
                  <User className="h-4 w-4 mr-2" />
                  View Details
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Search */}
          <SurfaceCard padding="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-text-secondary)]" />
              <input
                type="text"
                placeholder="Search drivers by name or phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] pl-10 pr-4 py-3 text-[var(--color-text-primary)]"
              />
            </div>
          </SurfaceCard>

          {/* Driver List */}
          <SurfaceCard padding="p-4">
            <h3 className="font-bold text-[var(--color-text-primary)] mb-4">
              Active Drivers
            </h3>
            <div className="space-y-3 max-h-[400px] overflow-y-auto">
              {filteredDrivers
                .filter((d) => d.status === "Active")
                .map((driver) => {
                  const isSelected = selectedDriver?.id === driver.id;
                  const marker = getMarkerByDriverId(driver.id);
                  return (
                    <div
                      key={driver.id}
                      className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                        isSelected
                          ? "bg-[var(--color-primary)]/10 ring-1 ring-[var(--color-primary)]"
                          : "hover:bg-[var(--color-background)]"
                      }`}
                      onClick={() => handleDriverSelect(driver)}
                    >
                      <img
                        src={driver.photo}
                        alt={driver.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[var(--color-text-primary)] truncate">
                          {driver.name}
                        </p>
                        <p className="text-xs text-[var(--color-text-secondary)] truncate">
                          {driver.phone}
                        </p>
                      </div>
                      {marker && (
                        <div className="h-3 w-3 rounded-full bg-green-500" />
                      )}
                    </div>
                  );
                })}
            </div>
          </SurfaceCard>
        </div>
      </div>
    </div>
  );
}
