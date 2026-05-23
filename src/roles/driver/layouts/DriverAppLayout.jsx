import { Outlet, useLocation } from "react-router-dom";
import { DriverPrimaryNavigation } from "../navigation/DriverPrimaryNavigation.jsx";
import { driverShellShowsPrimaryNavigation } from "../navigation/driverShellVisibility.js";
import { MobileContainer } from "../../../components/common/MobileContainer.jsx";

/**
 * DriverAppLayout — Separate layout for driver dashboard & operations.
 * Wraps all driver in-app routes (dashboard, activity, earnings, wallet, profile).
 * Auth pages are NOT wrapped by this layout.
 */
export function DriverAppLayout() {
  const { pathname } = useLocation();
  const showNav = driverShellShowsPrimaryNavigation(pathname);

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{
        background:
          "linear-gradient(180deg, var(--color-background) 0%, #e8edf5 100%)",
      }}
    >
      <MobileContainer className="flex-1" padded={false}>
        <div className="mx-auto flex min-h-screen w-full max-w-md flex-1 flex-col shadow-[0_0_0_1px_rgba(13,71,161,0.06),0_24px_48px_-24px_rgba(13,71,161,0.18)]">
          <main className="flex-1 pb-2">
            <Outlet />
          </main>
          {showNav && <DriverPrimaryNavigation />}
        </div>
      </MobileContainer>
    </div>
  );
}
