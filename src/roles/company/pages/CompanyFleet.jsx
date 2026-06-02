import { MobileContainer } from "../../../components/common/MobileContainer.jsx";
import { Button } from "../../../components/common/Button.jsx";

const fleetData = [
  { id: 1, name: "HaulMaster Van", plate: "AHK-9920", status: "Active" },
  { id: 2, name: "CargoX Truck", plate: "KTR-1102", status: "Maintenance" },
  { id: 3, name: "RapidMover Pickup", plate: "ZPG-3011", status: "Idle" },
];

export function CompanyFleet() {
  return (
    <div className="min-h-screen bg-(--color-background)">
      <MobileContainer>
        <div className="mx-auto max-w-md space-y-6 py-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-(--color-text-primary)">Fleet</h1>
            <p className="text-sm text-(--color-text-secondary)">Manage your company vehicles and see current status at a glance.</p>
          </div>

          <div className="space-y-3 rounded-4xl border border-(--color-border) bg-white p-4 shadow-sm">
            {fleetData.map((vehicle) => (
              <div key={vehicle.id} className="flex items-center justify-between rounded-3xl border border-(--color-border) bg-(--color-background) p-4">
                <div>
                  <p className="font-semibold text-(--color-text-primary)">{vehicle.name}</p>
                  <p className="text-sm text-(--color-text-secondary)">{vehicle.plate}</p>
                </div>
                <span className="rounded-full bg-(--color-surface) px-3 py-1 text-xs font-semibold text-(--color-text-secondary)">{vehicle.status}</span>
              </div>
            ))}
          </div>

          <Button type="button" className="w-full">Add new vehicle</Button>
        </div>
      </MobileContainer>
    </div>
  );
}
