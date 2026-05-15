import { PaymentStatusBadge } from "./PaymentStatusBadge.jsx";

export function TransactionCard({ transaction, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-[#002A98]/50 hover:bg-slate-50"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#002A98]/10 text-2xl text-[#002A98]">
          💳
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">{transaction.title}</p>
          <p className="text-xs text-slate-500">{transaction.date}</p>
        </div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <p className="text-sm font-bold text-slate-900">{transaction.amount}</p>
        <PaymentStatusBadge status={transaction.status} />
      </div>
    </button>
  );
}
