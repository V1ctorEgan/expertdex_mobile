import { useMemo, useState } from "react";
import { Button } from "../../../components/common/Button.jsx";
import { Input } from "../../../components/common/Input.jsx";
import { StatusPill } from "../../../components/ui/StatusPill.jsx";
import { MobileContainer } from "../../../components/common/MobileContainer.jsx";

const initialVehicles = [
  { id: 1, name: "HaulMaster Van", plate: "ABC-1234", category: "Van" },
  { id: 2, name: "HeavyLift Truck", plate: "DXY-9876", category: "Truck" },
];

const initialDrivers = [
  { id: 1, name: "Chinedu Okoye", status: "On route", location: "Lagos Island" },
  { id: 2, name: "Aisha Bello", status: "Idle", location: "Ikeja Toll Gate" },
  { id: 3, name: "Peter Nwosu", status: "Delivering", location: "Apapa Port" },
];

export function CompanyDashboardHome() {
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [newVehicle, setNewVehicle] = useState({ name: "", plate: "", category: "" });
  const [drivers] = useState(initialDrivers);

  const totalVehicles = vehicles.length;
  const activeDrivers = useMemo(
    () => drivers.filter((driver) => driver.status !== "Idle").length,
    [drivers],
  );

  const addVehicle = () => {
    if (!newVehicle.name.trim() || !newVehicle.plate.trim() || !newVehicle.category.trim()) {
      return;
    }

    setVehicles((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: newVehicle.name,
        plate: newVehicle.plate,
        category: newVehicle.category,
      },
    ]);
    setNewVehicle({ name: "", plate: "", category: "" });
  };

  const removeVehicle = (id) => {
    setVehicles((prev) => prev.filter((vehicle) => vehicle.id !== id));
  };

  return (
    <div className="min-h-screen bg-(--color-background)">
      <MobileContainer>
        <div className="mx-auto max-w-md space-y-6 py-6">
          <div className="space-y-3 rounded-4xl border border-(--color-border) bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-(--color-primary)">Enterprise dashboard</p>
                <h1 className="mt-2 text-2xl font-bold text-(--color-text-primary)">Manage your fleet and drivers</h1>
              </div>
            </div>
            <p className="text-sm text-(--color-text-secondary)">
              Add vehicles, track drivers, and monitor enterprise operations from your mobile dashboard.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-4xl border border-(--color-border) bg-white p-4 shadow-sm">
              <p className="text-xs uppercase tracking-[0.24em] text-(--color-text-secondary)">Fleet</p>
              <p className="mt-3 text-3xl font-bold text-(--color-text-primary)">{totalVehicles}</p>
              <p className="text-sm text-(--color-text-secondary)">Vehicles under your enterprise</p>
            </div>
            <div className="rounded-4xl border border-(--color-border) bg-white p-4 shadow-sm">
              <p className="text-xs uppercase tracking-[0.24em] text-(--color-text-secondary)">Active drivers</p>
              <p className="mt-3 text-3xl font-bold text-(--color-text-primary)">{activeDrivers}</p>
              <p className="text-sm text-(--color-text-secondary)">Drivers currently on route</p>
            </div>
          </div>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-(--color-text-primary)">Fleet management</h2>
                <p className="text-sm text-(--color-text-secondary)">Add, manage, and remove your company vehicles.</p>
              </div>
            </div>
            <div className="space-y-3 rounded-4xl border border-(--color-border) bg-white p-4 shadow-sm">
              {vehicles.map((vehicle) => (
                <div key={vehicle.id} className="flex items-center justify-between gap-3 rounded-3xl border border-(--color-border) bg-(--color-background) p-4">
                  <div>
                    <p className="font-semibold text-(--color-text-primary)">{vehicle.name}</p>
                    <p className="text-sm text-(--color-text-secondary)">{vehicle.category} • {vehicle.plate}</p>
                  </div>
                  <Button
                    type="button"
                    variant="danger"
                    fullWidth={false}
                    className="px-3 py-2"
                    onClick={() => removeVehicle(vehicle.id)}
                  >
                    Delete
                  </Button>
                </div>
              ))}

              <div className="space-y-3 rounded-3xl border border-(--color-border) bg-(--color-surface) p-4">
                <h3 className="text-sm font-semibold text-(--color-text-primary)">Add new vehicle</h3>
                <Input
                  label="Vehicle name"
                  value={newVehicle.name}
                  onChange={(event) => setNewVehicle((prev) => ({ ...prev, name: event.target.value }))}
                  placeholder="HaulMaster Van"
                />
                <Input
                  label="Plate number"
                  value={newVehicle.plate}
                  onChange={(event) => setNewVehicle((prev) => ({ ...prev, plate: event.target.value }))}
                  placeholder="ABC-1234"
                />
                <Input
                  label="Category"
                  value={newVehicle.category}
                  onChange={(event) => setNewVehicle((prev) => ({ ...prev, category: event.target.value }))}
                  placeholder="Van, Truck, Pickup"
                />
                <Button type="button" onClick={addVehicle} className="w-full">
                  Add vehicle
                </Button>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <div>
              <h2 className="text-xl font-bold text-(--color-text-primary)">Driver activity</h2>
              <p className="text-sm text-(--color-text-secondary)">See where your drivers are and what they are doing.</p>
            </div>
            <div className="space-y-3 rounded-4xl border border-(--color-border) bg-white p-4 shadow-sm">
              {drivers.map((driver) => (
                <div key={driver.id} className="rounded-3xl border border-(--color-border) p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-(--color-text-primary)">{driver.name}</p>
                      <p className="text-sm text-(--color-text-secondary)">{driver.location}</p>
                    </div>
                    <StatusPill tone={driver.status === "Idle" ? "neutral" : "success"}>
                      {driver.status}
                    </StatusPill>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </MobileContainer>
    </div>
  );
}
