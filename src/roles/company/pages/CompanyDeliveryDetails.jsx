import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, Truck, User, Clock, DollarSign } from "lucide-react";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { MOCK_DELIVERIES } from "../../../data/company/mockData.js";
import { COMPANY_ROUTE_PATHS } from "../../../constants/appRoutes.js";

export function CompanyDeliveryDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const delivery = MOCK_DELIVERIES.find((d) => d.id === parseInt(id));

  if (!delivery) return <div>Delivery not found</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          fullWidth={false}
          onClick={() => navigate(COMPANY_ROUTE_PATHS.DELIVERIES)}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            Delivery Details
          </h1>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <SurfaceCard padding="p-6">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
                  Order #{delivery.id}
                </h2>
                <p className="text-[var(--color-text-secondary)]">
                  {new Date().toLocaleDateString()}
                </p>
              </div>
              <StatusBadge status={delivery.status} />
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex flex-col items-center gap-1">
                  <MapPin className="h-6 w-6 text-green-600" />
                  <div className="h-12 w-0.5 bg-gray-300" />
                </div>
                <div>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    Pickup
                  </p>
                  <p className="text-lg font-medium text-[var(--color-text-primary)]">
                    {delivery.pickup}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-red-600" />
                <div>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    Dropoff
                  </p>
                  <p className="text-lg font-medium text-[var(--color-text-primary)]">
                    {delivery.dropoff}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--color-border)] pt-4">
              <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-4">
                Status Timeline
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-green-600" />
                  <div>
                    <p className="text-sm font-medium text-[var(--color-text-primary)]">
                      Order Created
                    </p>
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      10:00 AM
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-green-600" />
                  <div>
                    <p className="text-sm font-medium text-[var(--color-text-primary)]">
                      Driver Assigned
                    </p>
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      10:15 AM
                    </p>
                  </div>
                </div>
                {delivery.status === "Active" ||
                delivery.status === "Completed" ? (
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-green-600" />
                    <div>
                      <p className="text-sm font-medium text-[var(--color-text-primary)]">
                        In Transit
                      </p>
                      <p className="text-xs text-[var(--color-text-secondary)]">
                        10:30 AM
                      </p>
                    </div>
                  </div>
                ) : null}
                {delivery.status === "Completed" ? (
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-green-600" />
                    <div>
                      <p className="text-sm font-medium text-[var(--color-text-primary)]">
                        Delivered
                      </p>
                      <p className="text-xs text-[var(--color-text-secondary)]">
                        11:15 AM
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </SurfaceCard>
        </div>

        <div className="space-y-6">
          <SurfaceCard padding="p-6">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-4">
              Order Summary
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  Distance
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {delivery.distance}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  Est. Duration
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {delivery.estimatedDuration}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[var(--color-border)]">
                <span className="text-sm font-bold text-[var(--color-text-primary)]">
                  Price
                </span>
                <span className="text-lg font-bold text-[var(--color-primary)]">
                  {delivery.price}
                </span>
              </div>
            </div>
          </SurfaceCard>

          <SurfaceCard padding="p-6">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-4">
              Driver & Vehicle
            </h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center">
                <User className="h-6 w-6 text-[var(--color-primary)]" />
              </div>
              <div>
                <p className="font-medium text-[var(--color-text-primary)]">
                  {delivery.driver}
                </p>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  {delivery.vehicle}
                </p>
              </div>
            </div>
          </SurfaceCard>
        </div>
      </div>
    </div>
  );
}
