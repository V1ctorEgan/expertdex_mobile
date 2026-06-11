import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { TransactionCard } from "../components/payments/TransactionCard.jsx";
import { EmptyPaymentState } from "../components/payments/EmptyPaymentState.jsx";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";

const dummyTransactions = [
  {
    id: "txn-001",
    title: "Card debit to Jeff Doe",
    amount: "60,000",
    date: "Dec 11th, 18:33:02",
    status: "Successful",
  },
  {
    id: "txn-002",
    title: "Transfer to Anna Smith",
    amount: "42,500",
    date: "Dec 10th, 14:20:18",
    status: "Successful",
  },
  {
    id: "txn-003",
    title: "Card debit to Michael Lee",
    amount: "38,700",
    date: "Dec 09th, 09:11:44",
    status: "Successful",
  },
  {
    id: "txn-004",
    title: "Transfer to Jeff Doe",
    amount: "15,200",
    date: "Dec 08th, 20:05:12",
    status: "Successful",
  },
];

export function PaymentHistory() {
  const navigate = useNavigate();
  const transactions = useMemo(() => dummyTransactions, []);

  return (
    <PageScaffold title="Payment History">
      <div className="space-y-4 pb-24 ">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-semibold  text-[#002A98]"
        >
          ‹ Back
        </button>

        <div className="space-y-4">
          {transactions.length === 0 ? (
            <EmptyPaymentState />
          ) : (
            <div className="space-y-3">
              {transactions.map((transaction) => (
                <TransactionCard
                  key={transaction.id}
                  transaction={transaction}
                  onClick={() => {
                    console.log("Transaction selected", transaction.id);
                    navigate(USER_ROUTE_PATHS.PAYMENT_DETAILS(transaction.id));
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </PageScaffold>
  );
}
