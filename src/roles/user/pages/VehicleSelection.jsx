import { useNavigate } from "react-router-dom";
import { MainDashboardLayout } from "../../../dashboard/layouts/MainDashboardLayout.jsx";
import { VehicleSelectionSection } from "../../../dashboard/vehicles/VehicleSelectionSection.jsx";

export function VehicleSelection() {
  const navigate = useNavigate();

  const handleSelectVehicle = (vehicleName) => {
    console.log("Selected vehicle:", vehicleName);
    // TODO: Navigate to next step (payment/confirmation)
  };

  return (
    <MainDashboardLayout>
      <div className="min-h-screen bg-white pb-24">
        <VehicleSelectionSection
          onBack={() => navigate(-1)}
          onSelectVehicle={handleSelectVehicle}
    
        />
      </div>
    </MainDashboardLayout>
  );
}
