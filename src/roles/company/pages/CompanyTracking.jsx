import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleMap, Marker } from "@react-google-maps/api";
import { MapPin, Truck, User, Phone, Search } from "lucide-react";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { MOCK_TRACKING_MARKERS, MOCK_DRIVERS, MOCK_VEHICLES } from "../../../data/company/mockData.js";
import { COMPANY_ROUTE_PATHS } from "../../../constants/appRoutes.js";

const mapContainerStyle = {
  width: "100%",
  height: "100%",
};

const defaultCenter = {
  lat: 6.5244,
  lng: 3.3792, // Lagos
};

export function CompanyTracking() {
  const navigate = useNavigate();
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDrivers = MOCK_DRIVERS.filter(
    (driver) =>
      driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.phone.includes(searchQuery)
  );

  const getDriverByMarkerId = (markerId) => {
    const marker = MOCK_TRACKING_MARKERS.find((m) => m.id === markerId);
    return MOCK_DRIVERS.find((d) => d.id === marker?.driverId);
  };

  const getVehicleByDriverId = (driverId) => {
    const driver = MOCK_DRIVERS.find((d) => d.id === driverId);
    return MOCK_VEHICLES.find((v) => v.driverName === driver?.name);
  };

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
        {/* Map */}
        <div className="lg:col-span-2 rounded-2xl bg-[var(--color-surface)] shadow-[var(--shadow-card)] ring-1 ring-[var(--color-border)] overflow-hidden">
          <div className="relative h-[500px]">
            <GoogleMap
              mapContainerStyle={mapContainerStyle}
              center={defaultCenter}
              zoom={12}
            >
              {MOCK_TRACKING_MARKERS.map((marker) => {
                const driver = getDriverByMarkerId(marker.id);
                return (
                  <Marker
                    key={marker.id}
                    position={{ lat: marker.lat, lng: marker.lng }}
                    onClick={() => setSelectedMarker(marker)}
                    icon={{
                      url: selectedMarker?.id === marker.id
                        ? "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
                        : "http://maps.google.com/mapfiles/ms/icons/orange-dot.png",
                    }}
                    title={driver?.name || "Unknown Driver"}
                  />
                );
              })}
            </GoogleMap>
          </div>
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

          {/* Selected Marker Details */}
          {selectedMarker ? (
            <SurfaceCard padding="p-6">
              {(() => {
                const driver = getDriverByMarkerId(selectedMarker.id);
                const vehicle = getVehicleByDriverId(driver?.id);
                return (
                  <>
                    <div className="flex items-center gap-4">
                      <img
                        src={driver?.photo}
                        alt={driver?.name}
                        className="h-16 w-16 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-bold text-[var(--color-text-primary)]">
                          {driver?.name}
                        </h3>
                        <StatusBadge status={selectedMarker.status} />
                      </div>
                    </div>

                    <div className="mt-6 space-y-4">
                      <div className="flex items-center gap-3">
                        <Truck className="h-5 w-5 text-[var(--color-text-secondary)]" />
                        <div>
                          <p className="text-sm text-[var(--color-text-secondary)]">
                            Vehicle
                          </p>
                          <p className="text-sm font-medium text-[var(--color-text-primary)]">
                            {vehicle?.type || "Unassigned"}
                          </p>
                          <p className="text-xs text-[var(--color-text-secondary)]">
                            {vehicle?.plate || ""}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <MapPin className="h-5 w-5 text-[var(--color-text-secondary)]" />
                        <div>
                          <p className="text-sm text-[var(--color-text-secondary)]">
                            Current Speed
                          </p>
                          <p className="text-sm font-medium text-[var(--color-text-primary)]">
                            {selectedMarker.speed} km/h
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Phone className="h-5 w-5 text-[var(--color-text-secondary)]" />
                        <div className="flex-1">
                          <p className="text-sm text-[var(--color-text-secondary)]">
                            Phone
                          </p>
                          <p className="text-sm font-medium text-[var(--color-text-primary)]">
                            {driver?.phone}
                          </p>
                        </div>
                        <a
                          href={`tel:${driver?.phone}`}
                          className="p-2 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 transition-colors"
                        >
                          <Phone className="h-4 w-4 text-white" />
                        </a>
                      </div>
                    </div>

                    <div className="mt-6">
                      <Button
                        fullWidth
                        onClick={() =>
                          navigate(COMPANY_ROUTE_PATHS.DRIVER_DETAILS(driver?.id))
                        }
                      >
                        <User className="h-4 w-4 mr-2" />
                        View Driver Details
                      </Button>
                    </div>
                  </>
                );
              })()}
            </SurfaceCard>
          ) : (
            <SurfaceCard padding="p-6">
              <div className="text-center py-8">
                <MapPin className="h-12 w-12 mx-auto text-[var(--color-text-secondary)] mb-4" />
                <p className="text-[var(--color-text-secondary)]">
                  Select a marker on the map to view driver details
                </p>
              </div>
            </SurfaceCard>
          )}

          {/* Driver List */}
          <SurfaceCard padding="p-4">
            <h3 className="font-bold text-[var(--color-text-primary)] mb-4">
              Active Drivers
            </h3>
            <div className="space-y-3">
              {filteredDrivers
                .filter((d) => d.status === "Active")
                .map((driver) => {
                  const marker = MOCK_TRACKING_MARKERS.find(
                    (m) => m.driverId === driver.id
                  );
                  return (
                    <div
                      key={driver.id}
                      className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                        selectedMarker?.driverId === driver.id
                          ? "bg-[var(--color-primary)]/10 ring-1 ring-[var(--color-primary)]"
                          : "hover:bg-[var(--color-background)]"
                      }`}
                      onClick={() => marker && setSelectedMarker(marker)}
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
