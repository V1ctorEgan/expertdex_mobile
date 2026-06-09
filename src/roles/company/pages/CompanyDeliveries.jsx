import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Truck, User, Phone } from "lucide-react";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { MOCK_DELIVERIES } from "../../../data/company/mockData.js";
import { COMPANY_ROUTE_PATHS } from "../../../constants/appRoutes.js";

const TABS = ["Active", "Pending", "Completed", "Cancelled"];

export function CompanyDeliveries() {
  const [activeTab, setActiveTab] = useState("Active");
  const navigate = useNavigate();

  const filteredDeliveries = MOCK_DELIVERIES.filter(
    (d) => d.status === activeTab
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          Deliveries
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          Manage delivery orders
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
              activeTab === tab
                ? "bg-[var(--color-primary)] text-white"
                : "bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-background)]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Delivery Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredDeliveries.map((delivery) => (
          <SurfaceCard key={delivery.id} padding="p-6">
            <div className="flex justify-between items-start">
              <h3 className="font-bold text-[var(--color-text-primary)]">
                Order #{delivery.id}
              </h3>
              <StatusBadge status={delivery.status} />
            </div>
            <div className="mt-4 space-y-3">
              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-green-500" />
                <div>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    Pickup
                  </p>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {delivery.pickup}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-red-500" />
                <div>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    Dropoff
                  </p>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {delivery.dropoff}
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-[var(--color-text-secondary)]" />
                <span className="text-sm text-[var(--color-text-secondary)]">
                  {delivery.vehicle}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-[var(--color-text-secondary)]" />
                <span className="text-sm text-[var(--color-text-secondary)]">
                  {delivery.driver}
                </span>
              </div>
            </div>
            <div className="mt-4 flex justify-between items-center pt-4 border-t border-[var(--color-border)]">
              <div>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  Distance
                </p>
                <p className="text-sm font-bold text-[var(--color-text-primary)]">
                  {delivery.distance}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-[var(--color-text-secondary)]">
                  Price
                </p>
                <p className="text-sm font-bold text-[var(--color-text-primary)]">
                  {delivery.price}
                </p>
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              <Button
                variant="outline"
                fullWidth
                onClick={() =>
                  navigate(COMPANY_ROUTE_PATHS.DELIVERY_DETAILS(delivery.id))
                }
              >
                View Details
              </Button>
              {delivery.driverPhone && (
                <a
                  href={`tel:${delivery.driverPhone}`}
                  className="flex-1"
                >
                  <Button fullWidth>
                    <Phone className="h-4 w-4 mr-2" />
                    Call Driver
                  </Button>
                </a>
              )}
            </div>
          </SurfaceCard>
        ))}
      </div>
    </div>
  );
}
