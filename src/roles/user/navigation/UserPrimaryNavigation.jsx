import { NavLink } from "react-router-dom";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { userPrimaryNavigationItems } from "../../../constants/userNavigationItems.js";

export function UserPrimaryNavigation() {
  return (
    <nav
      className="sticky bottom-0 z-20 border-t border-[var(--color-border)]/90 bg-[var(--color-surface)]/95 px-2 py-2 backdrop-blur-md supports-[backdrop-filter]:bg-[var(--color-surface)]/85"
      aria-label="Primary"
    >
      <div className="mx-auto flex max-w-md items-stretch justify-between gap-1">
        {userPrimaryNavigationItems.map(({ key, label, to, icon: Icon }) => (
          <NavLink
            key={key}
            to={to}
            className={({ isActive }) =>
              [
                "relative flex flex-1 flex-col items-center gap-1 rounded-xl px-2 py-2 text-[11px] font-bold transition",
                isActive
                  ? "text-[var(--color-primary)]"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]",
              ].join(" ")
            }
            end={
              to === USER_ROUTE_PATHS.DASHBOARD ||
              to === USER_ROUTE_PATHS.PAYMENTS
            }
          >
            {({ isActive }) => (
              <>
                {isActive ? (
                  <span
                    className="absolute -top-0.5 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-[var(--color-secondary)]"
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
