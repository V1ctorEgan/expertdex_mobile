import { useNavigate, useParams } from "react-router-dom";
import { PageScaffold } from "../../../../components/ui/PageScaffold.jsx";
import { SurfaceCard } from "../../../../components/ui/SurfaceCard.jsx";
import { PrimaryButton } from "../../../../components/ui/PrimaryButton.jsx";

const transactionDetails = {
  "txn-001": {
    type: "Card debit",
    driver: "Jeff Doe",
    amount: "60,000",
    method: "Visa ending 3245",
    transactionId: "TRX-001-2026",
    date: "Dec 11th, 18:33:02",
    status: "Successful",
  },
  "txn-002": {
    type: "Transfer",
    driver: "Anna Smith",
    amount: "42,500",
    method: "Bank transfer",
    transactionId: "TRX-002-2026",
    date: "Dec 10th, 14:20:18",
    status: "Successful",
  },
};

export function TransactionDetails() {
  const { transactionId } = useParams();
  const navigate = useNavigate();
  const transaction = transactionDetails[transactionId] ?? {
    type: "Payment",
    driver: "Jeff Doe",
    amount: "60,000",
    method: "Visa ending 3245",
    transactionId: transactionId || "TRX-000",
    date: "Dec 11th, 18:33:02",
    status: "Successful",
  };

  return (
    <PageScaffold title="Transaction Details">
      <div className="space-y-4 pb-24">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#002A98]"
        >
          ‹ Back
        </button>

        <SurfaceCard className="space-y-5">
          <div>
            <p className="text-sm font-semibold text-slate-500">Transaction type</p>
            <p className="mt-1 text-base font-bold text-slate-900">{transaction.type}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500">Driver</p>
            <p className="mt-1 text-base font-bold text-slate-900">{transaction.driver}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500">Amount</p>
            <p className="mt-1 text-base font-bold text-slate-900">{transaction.amount}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500">Payment method</p>
            <p className="mt-1 text-base font-bold text-slate-900">{transaction.method}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500">Transaction ID</p>
            <p className="mt-1 text-base font-bold text-slate-900">{transaction.transactionId}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500">Date</p>
            <p className="mt-1 text-base font-bold text-slate-900">{transaction.date}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500">Status</p>
            <p className="mt-1 text-base font-bold text-slate-900">{transaction.status}</p>
          </div>
        </SurfaceCard>
{/* 
        <PrimaryButton type="button" onClick={() => navigate(-1)}>
          Return to Payments
        </PrimaryButton> */}
      </div>
    </PageScaffold>
  );
}
