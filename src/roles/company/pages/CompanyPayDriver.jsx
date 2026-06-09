import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { MOCK_DRIVERS } from "../../../data/company/mockData.js";
import { COMPANY_ROUTE_PATHS } from "../../../constants/appRoutes.js";

export function CompanyPayDriver() {
  const { id } = useParams();
  const navigate = useNavigate();
  const driver = MOCK_DRIVERS.find((d) => d.id === parseInt(id));
  const [formData, setFormData] = useState({
    bankName: "",
    accountNumber: "",
    amount: "",
    reference: "",
  });

  if (!driver) return <div>Driver not found</div>;

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Pay Driver:", { ...formData, driverId: id });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          fullWidth={false}
          onClick={() =>
            navigate(COMPANY_ROUTE_PATHS.DRIVER_DETAILS(id))
          }
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            Pay Driver
          </h1>
        </div>
      </div>

      <SurfaceCard padding="p-6">
        <div className="mb-6 pb-6 border-b border-[var(--color-border)]">
          <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
            {driver.name}
          </h2>
          <p className="text-[var(--color-text-secondary)]">
            Current earnings: {driver.earnings}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
              Bank Name
            </label>
            <input
              type="text"
              value={formData.bankName}
              onChange={(e) =>
                setFormData({ ...formData, bankName: e.target.value })
              }
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
              Account Number
            </label>
            <input
              type="text"
              value={formData.accountNumber}
              onChange={(e) =>
                setFormData({ ...formData, accountNumber: e.target.value })
              }
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
              Amount
            </label>
            <input
              type="number"
              value={formData.amount}
              onChange={(e) =>
                setFormData({ ...formData, amount: e.target.value })
              }
              placeholder="Enter amount"
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
              Reference
            </label>
            <input
              type="text"
              value={formData.reference}
              onChange={(e) =>
                setFormData({ ...formData, reference: e.target.value })
              }
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
            />
          </div>
          <div className="pt-4">
            <Button type="submit" fullWidth>
              Submit Payment
            </Button>
          </div>
        </form>
      </SurfaceCard>
    </div>
  );
}
