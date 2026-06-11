import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Edit, Ban, CheckCircle, DollarSign, MapPin, Star } from "lucide-react";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { MOCK_DRIVERS } from "../../../data/company/mockData.js";
import { COMPANY_ROUTE_PATHS } from "../../../constants/appRoutes.js";

export function CompanyDriverDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const driver = MOCK_DRIVERS.find((d) => d.id === parseInt(id));

  if (!driver) return <div>Driver not found</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          fullWidth={false}
          onClick={() => navigate(COMPANY_ROUTE_PATHS.DRIVERS)}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            Driver Details
          </h1>
        </div>
      </div>

      <SurfaceCard padding="p-6">
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <img
            src={driver.photo}
            alt={driver.name}
            className="h-32 w-32 rounded-full object-cover"
          />
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">
              {driver.name}
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <StatusBadge status={driver.status} />
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {driver.rating}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-[var(--color-text-secondary)]">Phone</p>
              <p className="text-lg font-medium text-[var(--color-text-primary)]">
                {driver.phone}
              </p>
            </div>
            <div>
              <p className="text-sm text-[var(--color-text-secondary)]">Email</p>
              <p className="text-lg font-medium text-[var(--color-text-primary)]">
                {driver.email}
              </p>
            </div>
            <div>
              <p className="text-sm text-[var(--color-text-secondary)]">Vehicle</p>
              <p className="text-lg font-medium text-[var(--color-text-primary)]">
                {driver.vehicle}
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-[var(--color-text-secondary)]">Completed Trips</p>
              <p className="text-lg font-medium text-[var(--color-text-primary)]">
                {driver.completedTrips}
              </p>
            </div>
            <div>
              <p className="text-sm text-[var(--color-text-secondary)]">Current Earnings</p>
              <p className="text-lg font-medium text-[var(--color-text-primary)]">
                {driver.earnings}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[var(--color-text-secondary)]" />
              <p className="text-sm text-[var(--color-text-secondary)]">
                {driver.currentLocation}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-3 flex-wrap">

          {/* since the edit is in the driver so remove this edit from here and delete this text from here .  */}
          {/* <Button
            variant="outline"
            fullWidth={false}
            onClick={() => console.log("Edit Driver:", driver.id)}
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit Driver
          </Button> */}
          <Button
            variant="secondary"
            fullWidth={false}
            onClick={() => console.log("Toggle Driver Status:", driver.id)}
          >
            {driver.status === "Active" ? (
              <>
                <Ban className="h-4 w-4 mr-2" />
                Suspend Driver
              </>
            ) : (
              <>
                <CheckCircle className="h-4 w-4 mr-2" />
                Activate Driver
              </>
            )}
          </Button>

          {/* and this pay driver should just be for the payment section and delete this text when you are done fixing this issues  */}
          {/* <Button
            fullWidth={false}
            onClick={() =>
              navigate(COMPANY_ROUTE_PATHS.PAY_DRIVER(driver.id))
            }
          >
            <DollarSign className="h-4 w-4 mr-2" />
            Pay Driver
          </Button> */}
        </div>
      </SurfaceCard>
    </div>
  );
}
