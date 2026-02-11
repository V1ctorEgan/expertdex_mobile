import React from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart3,
  Truck,
  Briefcase,
  Users,
  Wallet,
} from "lucide-react";

const CompanyBottomNavigation = ({ activeTab = "overview" }) => {
  const navigate = useNavigate();

  const navigationTabs = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "vehicles", label: "Vehicles", icon: Truck },
    { id: "jobs", label: "Jobs", icon: Briefcase },
    { id: "drivers", label: "Drivers", icon: Users },
    { id: "wallet", label: "Wallet", icon: Wallet },
  ];

  const handleTabClick = (tabId) => {
    if (tabId === "overview") {
      navigate("/company/dashboard");
    } else {
      navigate(`/company/${tabId}`);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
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
    </div>
  );
};

export default CompanyBottomNavigation;
