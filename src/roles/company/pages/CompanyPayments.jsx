import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { MOCK_TRANSACTIONS, MOCK_DRIVERS } from "../../../data/company/mockData.js";
import { X, Truck, User, Phone, Calendar, CreditCard, Package, DollarSign } from "lucide-react";
import { COMPANY_ROUTE_PATHS } from "../../../constants/appRoutes.js";

export function CompanyPayments() {
  const navigate = useNavigate();
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const getDriverByName = (name) => {
    return MOCK_DRIVERS.find((d) => d.name === name);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            Payments
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            View payment history and transactions
          </p>
        </div>
        <Button onClick={() => navigate(COMPANY_ROUTE_PATHS.PAY_DRIVER_LIST)} fullWidth={false}>
          <DollarSign className="h-5 w-5 mr-2" />
          Pay Driver
        </Button>
      </div>

      <SurfaceCard padding="p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                <th className="text-left py-3 px-4 text-sm font-semibold text-[var(--color-text-primary)]">
                  Date
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-[var(--color-text-primary)]">
                  Reference
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-[var(--color-text-primary)]">
                  Driver
                </th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-[var(--color-text-primary)]">
                  Amount
                </th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-[var(--color-text-primary)]">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {MOCK_TRANSACTIONS.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="border-b border-[var(--color-border)] hover:bg-[var(--color-background)] cursor-pointer transition-colors"
                  onClick={() => setSelectedTransaction(transaction)}
                >
                  <td className="py-4 px-4 text-sm text-[var(--color-text-primary)]">
                    {transaction.date}
                  </td>
                  <td className="py-4 px-4 text-sm text-[var(--color-text-primary)]">
                    {transaction.reference}
                  </td>
                  <td className="py-4 px-4 text-sm text-[var(--color-text-primary)]">
                    {transaction.driver}
                  </td>
                  <td className="py-4 px-4 text-sm font-semibold text-right text-[var(--color-text-primary)]">
                    {transaction.amount}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <StatusBadge status={transaction.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SurfaceCard>

      {/* Transaction Details Modal */}
      {selectedTransaction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <SurfaceCard padding="p-6" className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
                Payment Details
              </h2>
              <button
                onClick={() => setSelectedTransaction(null)}
                className="p-2 rounded-lg hover:bg-[var(--color-background)] transition-colors"
              >
                <X className="h-5 w-5 text-[var(--color-text-secondary)]" />
              </button>
            </div>

            {(() => {
              const driver = getDriverByName(selectedTransaction.driver);
              return (
                <div className="space-y-6">
                  {/* Driver Info */}
                  <div className="flex items-center gap-4">
                    <img
                      src={driver?.photo}
                      alt={selectedTransaction.driver}
                      className="h-16 w-16 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-bold text-[var(--color-text-primary)]">
                        {selectedTransaction.driver}
                      </h3>
                      <StatusBadge status={selectedTransaction.status} />
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar className="h-4 w-4 text-[var(--color-text-secondary)]" />
                        <span className="text-xs text-[var(--color-text-secondary)]">
                          Date
                        </span>
                      </div>
                      <p className="text-sm font-medium text-[var(--color-text-primary)]">
                        {selectedTransaction.date}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <CreditCard className="h-4 w-4 text-[var(--color-text-secondary)]" />
                        <span className="text-xs text-[var(--color-text-secondary)]">
                          Reference
                        </span>
                      </div>
                      <p className="text-sm font-medium text-[var(--color-text-primary)]">
                        {selectedTransaction.reference}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Package className="h-4 w-4 text-[var(--color-text-secondary)]" />
                        <span className="text-xs text-[var(--color-text-secondary)]">
                          Deliveries
                        </span>
                      </div>
                      <p className="text-sm font-medium text-[var(--color-text-primary)]">
                        {selectedTransaction.deliveryCount} deliveries
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Truck className="h-4 w-4 text-[var(--color-text-secondary)]" />
                        <span className="text-xs text-[var(--color-text-secondary)]">
                          Vehicle
                        </span>
                      </div>
                      <p className="text-sm font-medium text-[var(--color-text-primary)]">
                        {selectedTransaction.vehicle}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <CreditCard className="h-4 w-4 text-[var(--color-text-secondary)]" />
                        <span className="text-xs text-[var(--color-text-secondary)]">
                          Bank
                        </span>
                      </div>
                      <p className="text-sm font-medium text-[var(--color-text-primary)]">
                        {selectedTransaction.bank}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <CreditCard className="h-4 w-4 text-[var(--color-text-secondary)]" />
                        <span className="text-xs text-[var(--color-text-secondary)]">
                          Account
                        </span>
                      </div>
                      <p className="text-sm font-medium text-[var(--color-text-primary)]">
                        ****{selectedTransaction.accountNumber.slice(-4)}
                      </p>
                    </div>
                  </div>

                  {/* Amount */}
                  <div className="p-4 rounded-xl bg-[var(--color-primary)]/10">
                    <p className="text-xs text-[var(--color-text-secondary)] mb-1">
                      Total Amount
                    </p>
                    <p className="text-2xl font-bold text-[var(--color-primary)]">
                      {selectedTransaction.amount}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    {selectedTransaction.driverPhone && (
                      <a
                        href={`tel:${selectedTransaction.driverPhone}`}
                        className="flex-1"
                      >
                        <Button variant="outline" fullWidth>
                          <Phone className="h-4 w-4 mr-2" />
                          Call Driver
                        </Button>
                      </a>
                    )}
                    <Button
                      variant="outline"
                      fullWidth
                      onClick={() => setSelectedTransaction(null)}
                    >
                      Close
                    </Button>
                  </div>
                </div>
              );
            })()}
          </SurfaceCard>
        </div>
      )}
    </div>
  );
}
