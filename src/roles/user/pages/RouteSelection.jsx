import { useNavigate } from "react-router-dom";
import { MainDashboardLayout } from "../../../dashboard/layouts/MainDashboardLayout.jsx";
import { RouteSelectionSection } from "../../../dashboard/route/RouteSelectionSection.jsx";

export function RouteSelection() {
  const navigate = useNavigate();

  return (
    <MainDashboardLayout>
      <div className="min-h-screen bg-white pb-24">
        <RouteSelectionSection
          onBack={() => navigate(-1)}
          onContinue={() => navigate("/vehicle-selection")}
        />
      </div>
    </MainDashboardLayout>
  );
}
