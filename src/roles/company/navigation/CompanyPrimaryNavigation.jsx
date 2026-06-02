import { NavLink } from "react-router-dom";
import { Briefcase, ClipboardList, Home, Users, User } from "lucide-react";

const navItems = [
  { to: "/company/dashboard", label: "Dashboard", icon: Home },
  { to: "/company/fleet", label: "Fleet", icon: Briefcase },
  { to: "/company/requests", label: "Requests", icon: ClipboardList },
  { to: "/company/drivers", label: "Drivers", icon: Users },
  { to: "/company/profile", label: "Profile", icon: User },
];

export function CompanyPrimaryNavigation() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-(--color-border) bg-white/95 backdrop-blur-lg">
      <div className="mx-auto flex max-w-md items-center justify-between px-4 py-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition ${
                  isActive ? "text-(--color-primary)" : "text-(--color-text-secondary)"
                }`
              }
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
