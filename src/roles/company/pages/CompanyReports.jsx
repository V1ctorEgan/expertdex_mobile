 import { useState } from "react";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { LineChart } from "../components/LineChart.jsx";
import { MOCK_DELIVERY_TREND } from "../../../data/company/mockData.js";

const FILTERS = ["Today", "7 Days", "30 Days"];

export function CompanyReports() {
  const [activeFilter, setActiveFilter] = useState("7 Days");

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            Reports
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            View business analytics and reports
          </p>
        </div>
        <div className="flex gap-2">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                activeFilter === filter
                  ? "bg-[var(--color-primary)] text-white"
                  : "bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-background)]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <LineChart
          data={MOCK_DELIVERY_TREND}
          title="Delivery Trends"
        />
        <LineChart
          data={MOCK_DELIVERY_TREND}
          title="Revenue Analytics"
        />
        <LineChart
          data={MOCK_DELIVERY_TREND}
          title="Driver Performance"
        />
        <LineChart
          data={MOCK_DELIVERY_TREND}
          title="Monthly Delivery Trends"
        />
      </div>
    </div>
  );
}
