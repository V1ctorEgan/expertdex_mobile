import { useNavigate } from "react-router-dom";
import { Users, Truck, Package, Clock } from "lucide-react";
import { KPICard } from "../components/KPICard.jsx";
import { LineChart } from "../components/LineChart.jsx";
import {
  MOCK_DRIVERS,
  MOCK_VEHICLES,
  MOCK_DELIVERIES,
  MOCK_DELIVERY_TREND,
} from "../../../data/company/mockData.js";
import { COMPANY_ROUTE_PATHS } from "../../../constants/appRoutes.js";

export function CompanyDashboardHome() {
  const navigate = useNavigate();
  const activeDrivers = MOCK_DRIVERS.filter((d) => d.status === "Active").length;
  const availableVehicles = MOCK_VEHICLES.filter((v) => v.status === "Active").length;
  const activeDeliveries = MOCK_DELIVERIES.filter((d) => d.status === "Active").length;
  const pendingDeliveries = MOCK_DELIVERIES.filter((d) => d.status === "Pending").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          Operations Dashboard
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          Overview of your fleet and deliveries
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid lg:gap-6 gap-3 grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Active Drivers"
          value={activeDrivers}
          icon={Users}
          onClick={() => navigate(COMPANY_ROUTE_PATHS.DRIVERS)}
        />
        <KPICard
          title="Available Vehicles"
          value={availableVehicles}
          icon={Truck}
          onClick={() => navigate(COMPANY_ROUTE_PATHS.VEHICLES)}
        />
        <KPICard
          title="Active Deliveries"
          value={activeDeliveries}
          icon={Package}
          onClick={() => navigate(COMPANY_ROUTE_PATHS.DELIVERIES)}
        />
        <KPICard
          title="Pending Deliveries"
          value={pendingDeliveries}
          icon={Clock}
          onClick={() => navigate(COMPANY_ROUTE_PATHS.DELIVERIES)}
        />
      </div>

      {/* Delivery Trend Chart */}
      <div className="lg:col-span-2">
        <LineChart
          data={MOCK_DELIVERY_TREND}
          title="Delivery Trend (Last 7 Days)"
        />
      </div>
    </div>
  );
}
