import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  Home,
  Truck,
  Car,
  Users,
  MapPin,
  Briefcase,
  DollarSign,
  BarChart3,
  Settings,
  Bell,
  Menu,
  X,
} from "lucide-react";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { COMPANY_ROUTE_PATHS } from "../../../constants/appRoutes.js";

const desktopNavItems = [
  { to: COMPANY_ROUTE_PATHS.DASHBOARD, label: "Dashboard", icon: Home },
  { to: COMPANY_ROUTE_PATHS.VEHICLES, label: "Vehicles", icon: Car },
  { to: COMPANY_ROUTE_PATHS.FLEET, label: "Fleet", icon: Truck },
  { to: COMPANY_ROUTE_PATHS.DRIVERS, label: "Drivers", icon: Users },
  { to: COMPANY_ROUTE_PATHS.TRACKING, label: "Tracking", icon: MapPin },
  { to: COMPANY_ROUTE_PATHS.DELIVERIES, label: "Deliveries", icon: Briefcase },
  { to: COMPANY_ROUTE_PATHS.PAYMENTS, label: "Payments", icon: DollarSign },
  { to: COMPANY_ROUTE_PATHS.REPORTS, label: "Reports", icon: BarChart3 },
  { to: COMPANY_ROUTE_PATHS.SETTINGS, label: "Settings", icon: Settings },
];

const mobileNavItems = [
  { to: COMPANY_ROUTE_PATHS.DASHBOARD, label: "Dashboard", icon: Home },
  { to: COMPANY_ROUTE_PATHS.FLEET, label: "Fleet", icon: Truck },
  { to: COMPANY_ROUTE_PATHS.DRIVERS, label: "Drivers", icon: Users },
  { to: COMPANY_ROUTE_PATHS.TRACKING, label: "Tracking", icon: MapPin },
  { to: COMPANY_ROUTE_PATHS.SETTINGS, label: "Settings", icon: Settings },
];

export function CompanyLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-[var(--color-background)]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)] lg:flex">
        <div className="flex h-16 items-center border-b border-[var(--color-border)] px-5">
          <AppLogo />
          <span className="ml-3 text-lg font-bold text-[var(--color-text-primary)]">
            Harborline
          </span>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-4">
          {desktopNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.to;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                    : "text-[var(--color-text-secondary)] hover:bg-[var(--color-background)]"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform bg-[var(--color-surface)] shadow-xl transition-transform lg:hidden ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-[var(--color-border)] px-5">
          <div className="flex items-center">
            <AppLogo />
            <span className="ml-3 text-lg font-bold text-[var(--color-text-primary)]">
              Harborline
            </span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 text-[var(--color-text-secondary)]"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <nav className="space-y-1 px-3 py-4">
          {desktopNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.to;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                    : "text-[var(--color-text-secondary)] hover:bg-[var(--color-background)]"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Top Navbar */}
        <header className="flex h-16 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface)] px-5 lg:px-8">
          <div className="flex items-center">
            {/* make like what ever the company logo is should be here and display the logo of what the company saved and be there  */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="mr-3 p-2 text-[var(--color-text-secondary)] lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-[var(--color-text-secondary)]">
              <Bell className="h-6 w-6" />
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[var(--color-danger)]" />
            </button>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center">
                <span className="text-[var(--color-primary)] font-bold">HL</span>
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                  Harborline Logistics
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-5 lg:p-8 pb-24 lg:pb-8">
          <Outlet />
        </main>

        {/* Mobile Bottom Navigation */}
        <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-border)] bg-[var(--color-surface)] lg:hidden">
          <div className="mx-auto flex max-w-md items-center justify-around px-2 py-2">
            {mobileNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.to;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-2 ${
                    isActive
                      ? "text-[var(--color-primary)]"
                      : "text-[var(--color-text-secondary)]"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                  <span className="text-[11px] font-semibold">{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
