import { Outlet } from "react-router-dom";
import { MobileContainer } from "../../../components/common/MobileContainer.jsx";
import { CompanyPrimaryNavigation } from "../navigation/CompanyPrimaryNavigation.jsx";

export function CompanyAppLayout() {
  return (
    <div className="min-h-screen bg-(--color-background)">
      <MobileContainer className="pb-20">
        <div className="mx-auto max-w-md min-h-screen">
          <Outlet />
        </div>
      </MobileContainer>
      <CompanyPrimaryNavigation />
    </div>
  );
}
