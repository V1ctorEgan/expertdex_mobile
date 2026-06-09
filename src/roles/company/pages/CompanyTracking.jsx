import { useState } from "react";
import { MapPin, Truck, User } from "lucide-react";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import {
  MOCK_TRACKING_MARKERS,
  MOCK_DRIVERS,
  MOCK_VEHICLES,
} from "../../../data/company/mockData.js";

export function CompanyTracking() {
  const [selectedMarker, setSelectedMarker] = useState(null);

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
        {/* Map Placeholder (Google Maps ready) */}
        <div className="lg:col-span-2 rounded-2xl bg-[var(--color-surface)] shadow-[var(--shadow-card)] ring-1 ring-[var(--color-border)] overflow-hidden">
          <div className="relative h-[500px] bg-gray-100 flex items-center justify-center">
            {/* Mock Map Markers */}
            {MOCK_TRACKING_MARKERS.map((marker) => (
              <button
                key={marker.id}
                onClick={() => setSelectedMarker(marker)}
                className={`absolute transform -translate-x-1/2 -translate-y-full transition-all hover:scale-110 ${
                  selectedMarker?.id === marker.id ? "scale-125 z-10" : ""
                }`}
                style={{
                  left: `${30 + (marker.id - 1) * 25}%`,
                  top: `${40 + (marker.id - 1) * 15}%`,
                }}
              >
                <div className="p-2 bg-[var(--color-primary)] rounded-full shadow-lg">
                  <Truck className="h-6 w-6 text-white" />
                </div>
              </button>
            ))}
            <p className="text-[var(--color-text-secondary)]">
              Google Maps Container (Endpoint Ready)
            </p>
          </div>
        </div>

        {/* Marker Details Panel */}
        <div className="space-y-4">
          {selectedMarker ? (
            <SurfaceCard padding="p-6">
              {(() => {
                const driver = MOCK_DRIVERS.find(
                  (d) => d.id === selectedMarker.driverId
                );
                const vehicle = MOCK_VEHICLES.find(
                  (v) => v.driverName === driver?.name
                );
                return (
                  <>
                    <div className="flex items-center gap-4">
                      <User className="h-10 w-10 text-[var(--color-primary)]" />
                      <div>
                        <h3 className="font-bold text-[var(--color-text-primary)]">
                          {driver?.name}
                        </h3>
                        <StatusBadge status={selectedMarker.status} />
                      </div>
                    </div>
                    <div className="mt-4 space-y-3">
                      <div className="flex items-center gap-3">
                        <Truck className="h-5 w-5 text-[var(--color-text-secondary)]" />
                        <div>
                          <p className="text-sm text-[var(--color-text-secondary)]">
                            Vehicle
                          </p>
                          <p className="text-sm font-medium text-[var(--color-text-primary)]">
                            {vehicle?.type}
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
                    </div>
                  </>
                );
              })()}
            </SurfaceCard>
          ) : (
            <SurfaceCard padding="p-6">
              <p className="text-[var(--color-text-secondary)] text-center">
                Select a marker to view details
              </p>
            </SurfaceCard>
          )}
        </div>
      </div>
    </div>
  );
}
