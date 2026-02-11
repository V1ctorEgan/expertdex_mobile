import React from "react";
import { Home, Briefcase, TrendingUp, User } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const BottomNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { id: "home", label: "Home", icon: Home, path: "/driver/dashboard" },
    { id: "job", label: "Job", icon: Briefcase, path: "/driver/jobs" },
    { id: "earnings", label: "Earnings", icon: TrendingUp, path: "/driver/earnings" },
    { id: "profile", label: "Profile", icon: User, path: "/driver/profile" },
  ];

  const getActiveTab = () => {
    const path = location.pathname;
    if (path.includes("jobs")) return "job";
    if (path.includes("earnings")) return "earnings";
    if (path.includes("profile")) return "profile";
    return "home";
  };

  const activeTab = getActiveTab();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-w-md mx-auto">
      <div className="flex justify-around items-center h-20 px-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => navigate(tab.path)}
              className={`flex flex-col items-center justify-center gap-1 py-2 px-3 rounded-lg transition-all ${
                isActive
                  ? "text-blue-600"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              <Icon
                size={24}
                className={isActive ? "text-blue-600" : "text-gray-600"}
              />
              <span
                className={`text-xs font-medium ${
                  isActive ? "text-blue-600" : "text-gray-600"
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;
