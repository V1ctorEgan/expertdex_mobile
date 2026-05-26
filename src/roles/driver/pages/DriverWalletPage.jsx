import { useState } from "react";
import { motion } from "framer-motion";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { GhostButton } from "../../../components/ui/GhostButton.jsx";
import { Input } from "../../../components/common/Input.jsx";

/**
 * DriverWalletPage — Wallet balance, transactions, and withdrawal flow.
 */
export function DriverWalletPage() {
  const [balance] = useState(5840.75);
  const [showWithdrawal, setShowWithdrawal] = useState(false);
  const [withdrawalForm, setWithdrawalForm] = useState({
    bankName: "",
    accountNumber: "",
    accountName: "",
  });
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
      description: "Completed deliveries",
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

  const handleWithdrawal = (e) => {
    e.preventDefault();
    console.log("Withdrawal requested:", withdrawalForm);
    setShowWithdrawal(false);
    setWithdrawalForm({ bankName: "", accountNumber: "", accountName: "" });
  };

  return (
    <div className="min-h-screen bg-white px-4 py-6">
      <div className="mx-auto max-w-md space-y-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h1 className="text-2xl font-bold text-(--color-text-primary)">Wallet</h1>
          <p className="text-sm text-(--color-text-secondary)">Manage your balance and withdrawals</p>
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
            onClick={() => setShowWithdrawal(true)}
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

      {/* Withdrawal Modal */}
      {showWithdrawal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-black/40 flex items-end"
          onClick={() => setShowWithdrawal(false)}
        >
          <motion.div
            initial={{ y: 400 }}
            animate={{ y: 0 }}
            exit={{ y: 400 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full rounded-t-4xl border border-(--color-border) bg-white p-6 max-h-[90vh] overflow-y-auto"
          >
            <div className="mb-4 flex items-center justify-center">
              <div className="h-1 w-12 rounded-full bg-(--color-border)" />
            </div>

            <h2 className="text-xl font-bold text-(--color-text-primary)">Withdraw Funds</h2>
            <p className="mt-1 text-sm text-(--color-text-secondary)">
              Enter your bank details to request a withdrawal.
            </p>

            <form onSubmit={handleWithdrawal} className="mt-6 space-y-4">
              <Input
                label="Bank Name"
                value={withdrawalForm.bankName}
                onChange={(e) =>
                  setWithdrawalForm((prev) => ({ ...prev, bankName: e.target.value }))
                }
                placeholder="e.g., Access Bank, GTBank"
                required
              />

              <Input
                label="Account Number"
                value={withdrawalForm.accountNumber}
                onChange={(e) =>
                  setWithdrawalForm((prev) => ({
                    ...prev,
                    accountNumber: e.target.value.replace(/\D/g, "").slice(0, 10),
                  }))
                }
                placeholder="0123456789"
                inputMode="numeric"
                required
              />

              <Input
                label="Account Name"
                value={withdrawalForm.accountName}
                onChange={(e) =>
                  setWithdrawalForm((prev) => ({ ...prev, accountName: e.target.value }))
                }
                placeholder="Your name as shown on bank"
                required
              />

              <div className="rounded-2xl border border-(--color-border) bg-blue-50 p-4">
                <p className="text-xs text-(--color-text-secondary)">
                  <span className="font-semibold text-(--color-primary)">Withdrawal Amount:</span>{" "}
                  ₦{balance.toFixed(2)}
                </p>
                <p className="text-xs text-(--color-text-secondary) mt-2">
                  Transfers typically complete within 1-2 business days.
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <GhostButton
                  type="button"
                  className="flex-1 rounded-3xl"
                  onClick={() => setShowWithdrawal(false)}
                >
                  Cancel
                </GhostButton>
                <PrimaryButton
                  type="submit"
                  className="flex-1 rounded-3xl"
                  disabled={
                    !withdrawalForm.bankName ||
                    !withdrawalForm.accountNumber ||
                    !withdrawalForm.accountName
                  }
                >
                  Request Withdrawal
                </PrimaryButton>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
