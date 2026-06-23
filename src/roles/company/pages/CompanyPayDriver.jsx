import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle } from "lucide-react";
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
    // reference: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (driver) {
      setFormData({
        bankName: driver.bankName || "",
        accountNumber: driver.accountNumber || "",
        amount: driver.earnings.replace("₦", "").replace(",", "") || "",
        reference: `Payment to ${driver.name} - ${new Date().toLocaleDateString()}`,
      });
    }
  }, [driver]);

  if (!driver) return <div>Driver not found</div>;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Pay Driver:", { ...formData, driverId: id });
    setIsLoading(false);
    setIsSuccess(true);
  };

  const handleBack = () => {
    if (isSuccess) {
      navigate(COMPANY_ROUTE_PATHS.PAYMENTS);
    } else {
      navigate(COMPANY_ROUTE_PATHS.PAY_DRIVER_LIST);
    }
  };

  if (isSuccess) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            fullWidth={false}
            onClick={handleBack}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>
        <SurfaceCard padding="p-8">
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">
              Payment Successful!
            </h1>
            <p className="text-[var(--color-text-secondary)] mb-8">
              The payment to {driver.name} has been processed successfully.
            </p>
            <Button fullWidth onClick={handleBack}>
              Back to Payments
            </Button>
          </div>
        </SurfaceCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          fullWidth={false}
          onClick={handleBack}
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
          <div className="flex items-center gap-4 mb-4">
            <img
              src={driver.photo}
              alt={driver.name}
              className="h-16 w-16 rounded-full object-cover"
            />
            <div>
              <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
                {driver.name}
              </h2>
              <p className="text-[var(--color-text-secondary)]">
                {driver.phone}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-[var(--color-text-secondary)]">
                Completed Trips
              </p>
              <p className="text-sm font-medium text-[var(--color-text-primary)]">
                {driver.completedTrips}
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--color-text-secondary)]">
                Current Earnings
              </p>
              <p className="text-sm font-medium text-[var(--color-text-primary)]">
                {driver.earnings}
              </p>
            </div>
          </div>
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
              Amount (₦)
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
          {/* <div>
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
          </div> */}
          <div className="pt-4">
            <Button type="submit" fullWidth disabled={isLoading}>
              {isLoading ? "Processing..." : "Submit Payment"}
            </Button>
          </div>
        </form>
      </SurfaceCard>
    </div>
  );
}
