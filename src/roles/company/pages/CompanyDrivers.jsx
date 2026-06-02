import { MobileContainer } from "../../../components/common/MobileContainer.jsx";
import { StatusPill } from "../../../components/ui/StatusPill.jsx";

const drivers = [
  { id: 1, name: "Chinedu Okoye", role: "Lead driver", status: "On route" },
  { id: 2, name: "Aisha Bello", role: "Dispatcher", status: "Idle" },
  { id: 3, name: "Peter Nwosu", role: "Driver", status: "Delivering" },
];

export function CompanyDrivers() {
  return (
    <div className="min-h-screen bg-(--color-background)">
      <MobileContainer>
        <div className="mx-auto max-w-md space-y-6 py-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-(--color-text-primary)">Drivers</h1>
            <p className="text-sm text-(--color-text-secondary)">Monitor your active drivers and their current status.</p>
          </div>

          <div className="space-y-3 rounded-4xl border border-(--color-border) bg-white p-4 shadow-sm">
            {drivers.map((driver) => (
              <div key={driver.id} className="flex items-center justify-between gap-3 rounded-3xl border border-(--color-border) p-4">
                <div>
                  <p className="font-semibold text-(--color-text-primary)">{driver.name}</p>
                  <p className="text-sm text-(--color-text-secondary)">{driver.role}</p>
                </div>
                <StatusPill tone={driver.status === "Idle" ? "neutral" : "success"}>{driver.status}</StatusPill>
              </div>
            ))}
          </div>
        </div>
      </MobileContainer>
    </div>
  );
}
