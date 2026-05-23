import { useState } from "react";
import { motion } from "framer-motion";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";

/**
 * DriverWalletPage — Wallet balance, transactions, and payment methods.
 */
export function DriverWalletPage() {
  const [balance] = useState(5840.75);
  const [transactions] = useState([
    {
      id: 1,
      type: "payout",
      description: "Payout to bank account",
      amount: -5000,
      date: "2024-05-22",
      status: "completed",
    },
    {
      id: 2,
      type: "earning",
      description: "Deliveries + tips",
      amount: 2450.5,
      date: "2024-05-23",
      status: "completed",
    },
    {
      id: 3,
      type: "earning",
      description: "Morning deliveries",
      amount: 1850.25,
      date: "2024-05-23",
      status: "pending",
    },
  ]);

  return (
    <div className="min-h-screen bg-white px-4 py-6">
      <div className="mx-auto max-w-md space-y-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h1 className="text-2xl font-bold text-(--color-text-primary)">Wallet</h1>
          <p className="text-sm text-(--color-text-secondary)">Manage your balance and payments</p>
        </motion.div>

        {/* Balance Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="rounded-3xl border border-(--color-border) bg-gradient-to-br from-green-50 to-white p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-(--color-text-secondary)">
            Available Balance
          </p>
          <h2 className="mt-2 text-4xl font-bold text-(--color-primary)">₦{balance.toFixed(2)}</h2>
          <PrimaryButton
            type="button"
            className="mt-4 w-full rounded-3xl"
            onClick={() => console.log("Driver initiated withdrawal")}
          >
            Withdraw Funds
          </PrimaryButton>
        </motion.div>

        {/* Transaction History */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.15 }}
        >
          <h3 className="text-sm font-semibold text-(--color-text-primary) mb-2">
            Recent Transactions
          </h3>
          <div className="space-y-2">
            {transactions.map((txn) => (
              <div
                key={txn.id}
                className="flex items-center justify-between rounded-2xl border border-(--color-border) bg-white p-4"
              >
                <div className="flex-1">
                  <p className="text-sm font-semibold text-(--color-text-primary)">
                    {txn.description}
                  </p>
                  <p className="text-xs text-(--color-text-secondary)">
                    {new Date(txn.date).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p
                    className={`text-sm font-bold ${
                      txn.amount > 0 ? "text-green-600" : "text-(--color-text-primary)"
                    }`}
                  >
                    {txn.amount > 0 ? "+" : ""}₦{Math.abs(txn.amount).toFixed(2)}
                  </p>
                  <p className="text-xs text-(--color-text-secondary) mt-1">{txn.status}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
