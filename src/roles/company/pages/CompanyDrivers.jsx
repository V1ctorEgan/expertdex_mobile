import { useNavigate } from "react-router-dom";
import { Eye, Edit, Ban, CheckCircle, Trash2, Star } from "lucide-react";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { MOCK_DRIVERS } from "../../../data/company/mockData.js";
import { COMPANY_ROUTE_PATHS } from "../../../constants/appRoutes.js";

export function CompanyDrivers() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          Drivers
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          Manage your company drivers
        </p>
      </div>

      {/* Driver Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {MOCK_DRIVERS.map((driver) => (
          <SurfaceCard key={driver.id} padding="p-6">
            <div className="flex items-center gap-4">
              <img
                src={driver.photo}
                alt={driver.name}
                className="h-16 w-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="font-bold text-[var(--color-text-primary)]">
                  {driver.name}
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {driver.phone}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium text-[var(--color-text-primary)]">
                    {driver.rating}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  Vehicle
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {driver.vehicle}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  Completed Trips
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {driver.completedTrips}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  Status
                </span>
                <StatusBadge status={driver.status} />
              </div>
            </div>
            <div className="mt-4 flex gap-2 flex-wrap">
              <Button
                variant="outline"
                fullWidth
                onClick={() =>
                  navigate(COMPANY_ROUTE_PATHS.DRIVER_DETAILS(driver.id))
                }
              >
                <Eye className="h-4 w-4 mr-2" />
                View
              </Button>
              <Button
                variant="outline"
                fullWidth
                onClick={() => console.log("Edit Driver:", driver.id)}
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
              <Button
                variant="secondary"
                fullWidth
                onClick={() => console.log("Toggle Driver Status:", driver.id)}
              >
                {driver.status === "Active" ? (
                  <>
                    <Ban className="h-4 w-4 mr-2" />
                    Suspend
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Activate
                  </>
                )}
              </Button>
              <Button
                variant="danger"
                fullWidth
                onClick={() => console.log("Delete Driver:", driver.id)}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </Button>
            </div>
          </SurfaceCard>
        ))}
      </div>
    </div>
  );
}
