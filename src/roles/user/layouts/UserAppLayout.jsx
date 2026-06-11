import { Outlet, useLocation } from "react-router-dom";
import { UserPrimaryNavigation } from "../navigation/UserPrimaryNavigation.jsx";
import { userShellShowsPrimaryNavigation } from "../navigation/userShellVisibility.js";
import { MobileContainer } from "../../../components/common/MobileContainer.jsx";

export function UserAppLayout() {
  const { pathname } = useLocation();
  const showNav = userShellShowsPrimaryNavigation(pathname);

  return (
    <div
      className="flex min-h-screen flex-col "
      style={{
        background:
          "linear-gradient(180deg, var(--color-background) 0%, #e8edf5 100%)",
      }}
    >
      <MobileContainer className="flex-1" padded={false}>
        <div className="mx-auto flex min-h-screen w-full max-w-md flex-1 flex-col shadow-[0_0_0_1px_rgba(13,71,161,0.06),0_24px_48px_-24px_rgba(13,71,161,0.18)]">
          <main className="flex-1  ">
          {/* <main className="flex-1 pb-2"> */}
            <Outlet />
          </main>
       
           {/* <UserPrimaryNavigation /> */}
          {showNav && <UserPrimaryNavigation />}

  
        </div>
      </MobileContainer>
    </div>
  );
}
