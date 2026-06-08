import { useState } from "react";
import { KPICard } from "../components/KPICard.jsx";
import { DollarSign, Clock, CheckCircle } from "lucide-react";
import { MOCK_PAYOUTS_DATA } from "../../../data/company/mockData.js";

export function CompanyPayouts() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [withdrawalData, setWithdrawalData] = useState({
    bankName: "",
    accountNumber: "",
    accountName: "",
    amount: "",
  });

  const handleWithdrawal = (e) => {
    e.preventDefault();
    console.log("Withdrawal request:", withdrawalData);
    setIsModalOpen(false);
    setWithdrawalData({ bankName: "", accountNumber: "", accountName: "", amount: "" });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Payouts</h1>
        <p className="text-gray-600">Manage your payouts and withdrawals</p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <KPICard title="Available Balance" value={MOCK_PAYOUTS_DATA.availableBalance} icon={DollarSign} />
        <KPICard title="Pending Withdrawals" value={MOCK_PAYOUTS_DATA.pendingWithdrawals} icon={Clock} />
        <KPICard title="Completed Withdrawals" value={MOCK_PAYOUTS_DATA.completedWithdrawals} icon={CheckCircle} />
      </div>

      {/* Withdrawal Button */}
      <div className="flex justify-start">
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-lg bg-green-600 px-6 py-3 text-white hover:bg-green-700"
        >
          <DollarSign className="h-5 w-5" />
          Request Withdrawal
        </button>
      </div>

      {/* Withdrawal Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-2xl bg-white p-6">
            <h2 className="mb-6 text-xl font-bold text-gray-900">Request Withdrawal</h2>
            <form onSubmit={handleWithdrawal} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Bank Name</label>
                <input
                  type="text"
                  value={withdrawalData.bankName}
                  onChange={(e) => setWithdrawalData({ ...withdrawalData, bankName: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Account Number</label>
                <input
                  type="text"
                  value={withdrawalData.accountNumber}
                  onChange={(e) => setWithdrawalData({ ...withdrawalData, accountNumber: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Account Name</label>
                <input
                  type="text"
                  value={withdrawalData.accountName}
                  onChange={(e) => setWithdrawalData({ ...withdrawalData, accountName: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Amount</label>
                <input
                  type="number"
                  value={withdrawalData.amount}
                  onChange={(e) => setWithdrawalData({ ...withdrawalData, amount: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2"
                  placeholder="Enter amount"
                  required
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
