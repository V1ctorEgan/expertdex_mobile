import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, User, Phone, DollarSign } from "lucide-react";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { MOCK_DRIVERS } from "../../../data/company/mockData.js";
import { COMPANY_ROUTE_PATHS } from "../../../constants/appRoutes.js";

export function CompanyPayDriverList() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDrivers = MOCK_DRIVERS.filter(
    (driver) =>
      driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.phone.includes(searchQuery)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          fullWidth={false}
          onClick={() => navigate(COMPANY_ROUTE_PATHS.PAYMENTS)}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            Pay Drivers
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            Select a driver to process payment
          </p>
        </div>
      </div>

      <SurfaceCard padding="p-4" className="mb-6">
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-text-secondary)]" />
          <input
            type="text"
            placeholder="Search drivers by name or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] pl-10 pr-4 py-3 text-[var(--color-text-primary)]"
          />
        </div>
      </SurfaceCard>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredDrivers.map((driver) => (
          <SurfaceCard
            key={driver.id}
            padding="p-4"
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => navigate(COMPANY_ROUTE_PATHS.PAY_DRIVER(driver.id))}
          >
            <div className="flex items-center gap-4">
              <img
                src={driver.photo}
                alt={driver.name}
                className="h-16 w-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="font-bold text-[var(--color-text-primary)]">
                  {driver.name}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <StatusBadge status={driver.status} />
                </div>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  Phone
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {driver.phone}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  Current Earnings
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {driver.earnings}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  Completed Trips
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {driver.completedTrips}
                </span>
              </div>
            </div>
            <div className="mt-4">
              <Button
                fullWidth
                onClick={() => navigate(COMPANY_ROUTE_PATHS.PAY_DRIVER(driver.id))}
              >
                <DollarSign className="h-4 w-4 mr-2" />
                Pay Driver
              </Button>
            </div>
          </SurfaceCard>
        ))}
      </div>
    </div>
  );
}
