import { NavLink } from "react-router-dom";
import { Home, Clock, DollarSign, Wallet, User } from "lucide-react";
import { DRIVER_ROUTE_PATHS } from "../../../constants/appRoutes.js";

/**
 * DriverPrimaryNavigation — Operational bottom nav for driver app.
 * Different from user nav: focuses on job management, earnings, wallet.
 */
const driverNavigationItems = [
  {
    key: "home",
    label: "Home",
    to: DRIVER_ROUTE_PATHS.DASHBOARD,
    icon: Home,
  },
  {
    key: "activity",
    label: "Activity",
    to: DRIVER_ROUTE_PATHS.ACTIVITY,
    icon: Clock,
  },
  {
    key: "earnings",
    label: "Earnings",
    to: DRIVER_ROUTE_PATHS.EARNINGS,
    icon: DollarSign,
  },
  {
    key: "wallet",
    label: "Wallet",
    to: DRIVER_ROUTE_PATHS.WALLET,
    icon: Wallet,
  },
  {
    key: "profile",
    label: "Profile",
    to: DRIVER_ROUTE_PATHS.PROFILE,
    icon: User,
  },
];

export function DriverPrimaryNavigation() {
  return (
    <nav
      className="sticky bottom-0 z-20 border-t border-(--color-border)/90 bg-(--color-surface)/95 px-2 py-2 backdrop-blur-md supports-[backdrop-filter]:bg-(--color-surface)/85"
      aria-label="Driver Primary Navigation"
    >
      <div className="mx-auto flex max-w-md items-stretch justify-between gap-1">
        {driverNavigationItems.map(({ key, label, to, icon: Icon }) => (
          <NavLink
            key={key}
            to={to}
            className={({ isActive }) =>
              [
                "relative flex flex-1 flex-col items-center gap-1 rounded-xl px-2 py-2 text-[11px] font-bold transition",
                isActive
                  ? "text-(--color-primary)"
                  : "text-(--color-text-secondary) hover:text-(--color-text-primary)",
              ].join(" ")
            }
            end={
              to === DRIVER_ROUTE_PATHS.DASHBOARD ||
              to === DRIVER_ROUTE_PATHS.EARNINGS
            }
          >
            {({ isActive }) => (
              <>
                {isActive ? (
                  <span
                    className="absolute -top-0.5 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-(--color-secondary)"
                    aria-hidden
                  />
                ) : null}
                <Icon className="h-5 w-5" strokeWidth={2} aria-hidden />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
