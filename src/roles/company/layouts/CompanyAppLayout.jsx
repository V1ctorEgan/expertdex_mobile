import { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import { Menu, X, Home, Truck, Users, BriefcaseBusiness, DollarSign, BarChart3, Settings } from "lucide-react";
import { COMPANY_ROUTE_PATHS } from "../../../constants/appRoutes.js";

const navItems = [
  { to: COMPANY_ROUTE_PATHS.DASHBOARD, label: "Dashboard", icon: Home },
  { to: COMPANY_ROUTE_PATHS.FLEET, label: "Fleet", icon: Truck },
  { to: COMPANY_ROUTE_PATHS.DRIVERS, label: "Drivers", icon: Users },
  { to: COMPANY_ROUTE_PATHS.JOBS, label: "Jobs", icon: BriefcaseBusiness },
  { to: COMPANY_ROUTE_PATHS.PAYOUTS, label: "Payouts", icon: DollarSign },
  { to: COMPANY_ROUTE_PATHS.REPORTS, label: "Reports", icon: BarChart3 },
  { to: COMPANY_ROUTE_PATHS.SETTINGS, label: "Settings", icon: Settings },
];

export function CompanyAppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar for desktop */}
      <aside className="hidden w-64 flex-col border-r border-gray-200 bg-white lg:flex">
        <div className="flex h-16 items-center border-b border-gray-200 px-6">
          <img src="/image/findhaul-logo.png" alt="Findhaul" className="h-8" />
          <span className="ml-3 text-xl font-bold text-gray-900">Company Portal</span>
        </div>
        <nav className="flex-1 space-y-1 px-4 py-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    isActive ? "bg-green-50 text-green-700" : "text-gray-700 hover:bg-gray-50"
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Mobile sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 transform bg-white shadow-xl transition-transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:hidden`}>
        <div className="flex h-16 items-center justify-between border-b border-gray-200 px-6">
          <div className="flex items-center">
            <img src="/image/findhaul-logo.png" alt="Findhaul" className="h-8" />
            <span className="ml-3 text-lg font-bold text-gray-900">Company Portal</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="p-2 text-gray-500 hover:text-gray-700">
            <X className="h-6 w-6" />
          </button>
        </div>
        <nav className="space-y-1 px-4 py-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    isActive ? "bg-green-50 text-green-700" : "text-gray-700 hover:bg-gray-50"
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
          <button onClick={() => setSidebarOpen(true)} className="p-2 text-gray-500 hover:text-gray-700 lg:hidden">
            <Menu className="h-6 w-6" />
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
              <span className="text-green-700 font-bold">HL</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

