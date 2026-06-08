import { LineChart } from "../components/LineChart.jsx";
import { MOCK_CHART_DATA } from "../../../data/company/mockData.js";

export function CompanyReports() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
        <p className="text-gray-600">View your business analytics and reports</p>
      </div>

      {/* Reports Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <LineChart data={MOCK_CHART_DATA.revenue} title="Revenue Analytics" />
        <LineChart data={MOCK_CHART_DATA.deliveries} title="Delivery Trends" />
        <LineChart data={MOCK_CHART_DATA.fleetUtilization} title="Fleet Utilization" />
        <LineChart data={MOCK_CHART_DATA.deliveries} title="Monthly Delivery Trends" />
      </div>
    </div>
  );
}
