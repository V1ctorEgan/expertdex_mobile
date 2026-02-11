import React from "react";
import { Bell, Settings, Download, TrendingUp, TrendingDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BottomNavigation from "../components/BottomNavigation";

const DashboardPage = () => {
  const navigate = useNavigate();
  const driverName = "John"; // This should come from Redux store

  // Mock transaction data
  const transactions = [
    {
      id: 1,
      type: "transfer",
      from: "THOMAS EKE",
      amount: 60,
      date: "Dec 11th, 16:33:06",
      status: "Successful",
    },
    {
      id: 2,
      type: "transfer",
      from: "SARAH SMITH",
      amount: 45,
      date: "Dec 10th, 14:22:15",
      status: "Successful",
    },
    {
      id: 3,
      type: "transfer",
      from: "MIKE JOHNSON",
      amount: 75,
      date: "Dec 9th, 09:15:30",
      status: "Successful",
    },
    {
      id: 4,
      type: "transfer",
      from: "JANE DOE",
      amount: 50,
      date: "Dec 8th, 18:45:20",
      status: "Successful",
    },
  ];

  // Mock analytics data for chart
  const chartData = [
    { month: "Oct", current: 180, comparison: 160 },
    { month: "Nov", current: 220, comparison: 190 },
    { month: "Dec", current: 240, comparison: 210 },
  ];

  const maxValue = 240;

  return (
    <div className="min-h-screen bg-white pb-32 px-6 py-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Hi, {driverName}</h1>
          <p className="text-sm text-gray-500">Welcome back</p>
        </div>
        <div className="flex gap-3">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell size={24} className="text-gray-700" />
          </button>
          {/* <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Settings size={24} className="text-gray-700" />
          </button> */}
        </div>
      </div>

      {/* Total Earnings Card */}
      <div
        className="rounded-2xl p-6 text-white mb-8 shadow-lg"
        style={{
          background: `linear-gradient(135deg, #0D6EFD 0%, #0D5FD9 100%)`,
        }}
      >
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-blue-100 text-sm font-medium mb-1">
              Total Earnings
            </p>
            <h2 className="text-4xl font-bold">$240.00</h2>
          </div>
          <button
            onClick={() => navigate("/driver/withdraw")}
            className="bg-white text-blue-600 font-semibold py-2 px-6 rounded-full hover:bg-gray-50 transition-colors"
          >
            Withdraw
          </button>
        </div>
        <div className="flex justify-between text-sm text-blue-100">
          <div>
            <p className="text-xs opacity-75">This Month</p>
            <p className="font-semibold">$240.00</p>
          </div>
          <div>
            <p className="text-xs opacity-75">Last Month</p>
            <p className="font-semibold">$185.00</p>
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="mb-8">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          Transaction History
        </h3>
        <div className="space-y-3">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="bg-gray-50 rounded-xl p-4 flex items-center justify-between hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-4 flex-1">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Download size={20} className="text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">
                    Transfer from {transaction.from}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {transaction.date}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-gray-900">
                  +${transaction.amount}
                </p>
                <span className="inline-block bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1 rounded-lg mt-1">
                  {transaction.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Analytics Chart */}
      <div className="bg-gray-50 rounded-xl p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Performance</h3>
        <div className="relative h-56 flex items-end justify-between gap-4">
          {/* Chart area */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 300 200"
            style={{ overflow: "visible" }}
          >
            {/* Grid lines */}
            <line x1="0" y1="150" x2="300" y2="150" stroke="#E5E7EB" strokeWidth="1" />
            <line x1="0" y1="100" x2="300" y2="100" stroke="#E5E7EB" strokeWidth="1" />
            <line x1="0" y1="50" x2="300" y2="50" stroke="#E5E7EB" strokeWidth="1" />

            {/* Current performance line (Blue) */}
            <polyline
              points={chartData
                .map(
                  (d, i) =>
                    `${i * 150 + 50},${150 - (d.current / maxValue) * 130}`
                )
                .join(" ")}
              fill="none"
              stroke="#0D6EFD"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Comparison line (Red) */}
            <polyline
              points={chartData
                .map(
                  (d, i) =>
                    `${i * 150 + 50},${150 - (d.comparison / maxValue) * 130}`
                )
                .join(" ")}
              fill="none"
              stroke="#DC2626"
              strokeWidth="3"
              strokeDasharray="5,5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* X-axis labels */}
          <div className="absolute bottom-0 left-0 right-0 flex justify-between px-8 pt-8">
            {chartData.map((d) => (
              <span key={d.month} className="text-xs font-medium text-gray-600">
                {d.month}
              </span>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex gap-6 mt-10 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
            <span className="text-xs font-medium text-gray-700">
              Current Performance
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="w-3 h-3 border-2 border-red-600"
              style={{
                backgroundImage: "repeating-linear-gradient(45deg, #DC2626, #DC2626 2px, transparent 2px, transparent 6px)",
              }}
            ></div>
            <span className="text-xs font-medium text-gray-700">
              Comparison
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
};

export default DashboardPage;
