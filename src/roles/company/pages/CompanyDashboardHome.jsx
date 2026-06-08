import { KPICard } from "../components/KPICard.jsx";
import { LineChart } from "../components/LineChart.jsx";
import { MOCK_DASHBOARD_DATA, MOCK_CHART_DATA } from "../../../data/company/mockData.js";
import { DollarSign, Truck, Users, Package } from "lucide-react";

export function CompanyDashboardHome() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your fleet.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard title="Total Revenue" value={MOCK_DASHBOARD_DATA.totalRevenue} icon={DollarSign} />
        <KPICard title="Active Vehicles" value={MOCK_DASHBOARD_DATA.activeVehicles} icon={Truck} />
        <KPICard title="Active Drivers" value={MOCK_DASHBOARD_DATA.activeDrivers} icon={Users} />
        <KPICard title="Completed Deliveries" value={MOCK_DASHBOARD_DATA.completedDeliveries} icon={Package} />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-3">
        <LineChart data={MOCK_CHART_DATA.revenue} title="Revenue Trend" />
        <LineChart data={MOCK_CHART_DATA.deliveries} title="Deliveries Trend" />
        <LineChart data={MOCK_CHART_DATA.fleetUtilization} title="Fleet Utilization (%)" />
      </div>
    </div>
  );
}
