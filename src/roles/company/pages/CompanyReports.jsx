import { useState } from "react";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { LineChart } from "../components/LineChart.jsx";
import { MOCK_DELIVERY_TREND } from "../../../data/company/mockData.js";
import { Info, TrendingUp, TrendingDown, Minus } from "lucide-react";


// let the filter work 
const FILTERS = ["Today", "7 Days", "30 Days"];

export function CompanyReports() {
  const [activeFilter, setActiveFilter] = useState("7 Days");

  const getTrendAnalysis = () => {
    const values = MOCK_DELIVERY_TREND.map((d) => d.count);
    const first = values[0];
    const last = values[values.length - 1];
    const diff = last - first;

    if (diff > 2) {
      return {
        text: "Excellent performance! Deliveries are trending up significantly.",
        icon: TrendingUp,
        color: "text-green-500",
        bgColor: "bg-green-500/10",
      };
    } else if (diff > 0) {
      return {
        text: "Good performance! Deliveries are trending up slightly.",
        icon: TrendingUp,
        color: "text-green-500",
        bgColor: "bg-green-500/10",
      };
    } else if (diff < -2) {
      return {
        text: "Needs attention! Deliveries are trending down significantly.",
        icon: TrendingDown,
        color: "text-red-500",
        bgColor: "bg-red-500/10",
      };
    } else if (diff < 0) {
      return {
        text: "Needs attention! Deliveries are trending down slightly.",
        icon: TrendingDown,
        color: "text-red-500",
        bgColor: "bg-red-500/10",
      };
    } else {
      return {
        text: "Stable performance! Deliveries are holding steady.",
        icon: Minus,
        color: "text-blue-500",
        bgColor: "bg-blue-500/10",
      };
    }
  };

  const trendAnalysis = getTrendAnalysis();
  const TrendIcon = trendAnalysis.icon;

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

      {/* Trend Analysis Card */}
      <SurfaceCard padding="p-6">
        <div className="flex items-start gap-4">
          <div className={`p-3 rounded-xl ${trendAnalysis.bgColor}`}>
            <TrendIcon className={`h-6 w-6 ${trendAnalysis.color}`} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Info className="h-4 w-4 text-[var(--color-text-secondary)]" />
              <h3 className="font-semibold text-[var(--color-text-primary)]">
                Performance Analysis
              </h3>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)]">
              {trendAnalysis.text}
            </p>
          </div>
        </div>
      </SurfaceCard>

      {/* Charts Grid */}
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

      {/* Color Legend */}
      <SurfaceCard padding="p-6">
        <h3 className="font-semibold text-[var(--color-text-primary)] mb-4">
          Chart Legend
        </h3>
        <div className="flex flex-wrap gap-6">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded" style={{ backgroundColor: "#3b82f6" }} />
            <span className="text-sm text-[var(--color-text-secondary)]">
              Delivery Count
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded" style={{ backgroundColor: "#10b981" }} />
            <span className="text-sm text-[var(--color-text-secondary)]">
              Positive Trend
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded" style={{ backgroundColor: "#ef4444" }} />
            <span className="text-sm text-[var(--color-text-secondary)]">
              Negative Trend
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded" style={{ backgroundColor: "#6366f1" }} />
            <span className="text-sm text-[var(--color-text-secondary)]">
              Revenue
            </span>
          </div>
        </div>
      </SurfaceCard>
    </div>
  );
}
