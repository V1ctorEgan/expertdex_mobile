import { useEffect, useState } from "react";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { StatusPill } from "../../../components/ui/StatusPill.jsx";
import { fetchUserPaymentLedger } from "../../../services/user/userPaymentsService.js";

export function PaymentsPage() {
  const [ledger, setLedger] = useState(null);

  useEffect(() => {
    let active = true;
    fetchUserPaymentLedger().then((data) => {
      if (active) setLedger(data);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!ledger) {
    return (
      <PageScaffold title="Payments">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          Loading ledger activity…
        </p>
      </PageScaffold>
    );
  }

  return (
    <PageScaffold
      title="Payments"
      subtitle="Settlement history mirrors your accounting exports—each entry links back to a shipment record."
    >
      <SurfaceCard className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-text-secondary)]">
            Balance due
          </p>
          <p className="text-2xl font-bold text-[var(--color-text-primary)]">
            {ledger.balanceDue}
          </p>
          <p className="text-xs font-medium text-[var(--color-text-secondary)]">
            {ledger.currency} · net terms
          </p>
        </div>
        <StatusPill tone="success">Account current</StatusPill>
      </SurfaceCard>

      <div className="space-y-3">
        {ledger.recent.map((entry) => (
          <SurfaceCard key={entry.id} className="space-y-2">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-[var(--color-text-primary)]">
                  {entry.title}
                </p>
                <p className="text-xs font-medium text-[var(--color-text-secondary)]">
                  {entry.date}
                </p>
              </div>
              <p className="text-sm font-bold text-[var(--color-text-primary)]">
                {entry.amount}
              </p>
            </div>
            <p className="text-xs font-medium text-[var(--color-text-secondary)]">
              {entry.method}
            </p>
          </SurfaceCard>
        ))}
      </div>
    </PageScaffold>
  );
}
