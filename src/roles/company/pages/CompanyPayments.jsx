import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { MOCK_TRANSACTIONS } from "../../../data/company/mockData.js";

export function CompanyPayments() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          Payments
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          View payment history and transactions
        </p>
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
                  className="border-b border-[var(--color-border)] hover:bg-[var(--color-background)]"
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
    </div>
  );
}
