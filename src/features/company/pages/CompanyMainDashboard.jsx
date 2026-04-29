import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Bell,
  Settings,
} from "lucide-react";
import CompanyBottomNavigation from "../components/CompanyBottomNavigation";

const CompanyMainDashboard = () => {
  const navigate = useNavigate();
  const { profile, stats } = useSelector((state) => state.company);
  const [activeTab, setActiveTab] = useState("overview");
  const [chartRange, setChartRange] = useState("1W");

  // performance data will be derived from `stats` when backend provides time-series information
  const chartData = stats?.performance || {};
  const maxValue = stats?.maxPerformance || 100;  // fallback

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    navigate(`/company/${tabId}`);
  };

  return (
    <div className="min-h-screen w-screen  bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
              {profile?.companyLogo ? (
                <img
                  src={profile.companyLogo}
                  alt="Logo"
                  className="w-full h-full object-cover rounded-full"
                />
              ) : (
                profile?.enterpriseName?.[0] || "A"
              )}
            </div>
            <div>
              <h2 className="font-bold text-gray-900">Admin</h2>
              <p className="text-xs text-gray-500">{profile?.enterpriseName}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell size={20} className="text-gray-700" />
            </button>
            <button
              onClick={() => navigate("/company/settings")}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Settings size={20} className="text-gray-700" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 py-6">
        {activeTab === "overview" && (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {/* Active Jobs */}
              <div
                onClick={() => navigate("/company/jobs")}
                className="bg-white rounded-lg p-4 border border-gray-200 cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="text-2xl font-bold text-blue-600">
                    {stats?.activeJobs}
                  </p>
                  <span className="text-gray-400">›</span>
                </div>
                <p className="text-sm text-gray-600">Active Jobs</p>
              </div>

              {/* On Track */}
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-2xl font-bold text-green-600">
                    {stats?.onTrack}%
                  </p>
                  <span className="text-gray-400">›</span>
                </div>
                <p className="text-sm text-gray-600">On Track</p>
              </div>

              {/* Delayed */}
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-2xl font-bold text-yellow-600">
                    {stats?.delayed}
                  </p>
                  <span className="text-gray-400">›</span>
                </div>
                <p className="text-sm text-gray-600">Delayed</p>
              </div>

              {/* Critical */}
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-2xl font-bold text-red-600">
                    {stats?.critical}
                  </p>
                  <span className="text-gray-400">›</span>
                </div>
                <p className="text-sm text-gray-600">Critical</p>
              </div>

              {/* Total Vehicles */}
              <div
                onClick={() => navigate("/company/vehicles")}
                className="bg-white rounded-lg p-4 border border-gray-200 cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="text-2xl font-bold text-purple-600">
                    {stats?.totalVehicles}
                  </p>
                  <span className="text-gray-400">›</span>
                </div>
                <p className="text-sm text-gray-600">Total Vehicles</p>
              </div>

              {/* Total Drivers */}
              <div
                onClick={() => navigate("/company/drivers")}
                className="bg-white rounded-lg p-4 border border-gray-200 cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="text-2xl font-bold text-orange-600">
                    {stats?.totalDrivers}
                  </p>
                  <span className="text-gray-400">›</span>
                </div>
                <p className="text-sm text-gray-600">Total Drivers</p>
              </div>
            </div>

            {/* Chart Section */}
            <div className="bg-white rounded-lg p-4 border border-gray-200 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900">Performance</h3>
                <div className="flex gap-2 text-xs">
                  {["1W", "1M", "3M", "6M", "All"].map((range) => (
                    <button
                      key={range}
                      onClick={() => setChartRange(range)}
                      className={`px-2 py-1 rounded ${
                        chartRange === range
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bar Chart */}
              <div className="flex items-end gap-2 h-32 mb-4">
                {Object.entries(chartData).map(([day, value]) => (
                  <div key={day} className="flex-1 flex flex-col items-center">
                    <div className="relative w-full h-24 flex items-end justify-center">
                      <div
                        className="w-6 bg-blue-500 rounded-t transition-all"
                        style={{
                          height: `${(value / maxValue) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="text-xs text-gray-600 mt-1">{day}</span>
                  </div>
                ))}
              </div>

              {/* Scale */}
              <div className="flex justify-between text-xs text-gray-500 pl-0">
                <span>0%</span>
                <span>100%</span>
              </div>
            </div>
          </>
        )}

        {activeTab !== "overview" && (
          <div className="bg-white rounded-lg p-8 border border-gray-200 text-center">
            <p className="text-gray-600">
              {navigationTabs.find((t) => t.id === activeTab)?.label} page coming soon
            </p>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      {/* <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="max-w-md mx-auto px-3 py-3 flex justify-around">
          {navigationTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                  isActive
                    ? "text-blue-600 bg-blue-50"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Icon size={20} />
                <span className="text-xs font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div> */}
      <CompanyBottomNavigation activeTab={activeTab} />
    </div>
  );
};

export default CompanyMainDashboard;
