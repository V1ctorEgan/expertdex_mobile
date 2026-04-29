import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Wallet, Plus, ArrowUp, ArrowDown } from "lucide-react";
import CompanyBottomNavigation from "../components/CompanyBottomNavigation";

const CompanyWalletPage = () => {
  const navigate = useNavigate();
  const [showTopUp, setShowTopUp] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState("");

  const balance = 125500.50;
  const transactions = [
    { id: 2, type: "debit", description: "Driver Salary Payout", amount: -50000, time: "Yesterday, 10:00 AM" },
    { id: 1, type: "credit", description: "Job Payment - Marina Delivery", amount: 15000, time: "Today, 2:30 PM" },
    { id: 3, type: "credit", description: "Bulk Transport Job", amount: 25000, time: "2 days ago" },
    { id: 4, type: "debit", description: "Vehicle Maintenance", amount: -8000, time: "3 days ago" },
    { id: 5, type: "credit", description: "Express Delivery Job", amount: 12000, time: "4 days ago" },
    { id: 6, type: "debit", description: "Fuel Allocation", amount: -5000, time: "5 days ago" },
  ];

  return (
    <div className="min-h-screen w-screen  bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Wallet</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* Balance Card */}
        <div className="bg-linear-to-br from-blue-600 to-blue-700 rounded-lg p-6 text-white mb-6">
          <div className="flex items-start justify-between mb-8">
            <div>
              <p className="text-sm opacity-90 mb-1">Wallet Balance</p>
              <p className="text-3xl font-bold">₦{balance.toLocaleString()}</p>
            </div>
            <Wallet size={32} />
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowTopUp(!showTopUp)}
              className="flex-1 bg-white text-blue-600 font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors"
            >
              <Plus size={18} />
              Top Up Wallet
            </button>
            <button
              onClick={() => navigate("/company/wallet/pay-driver")}
              className="flex-1 bg-blue-500 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-600 transition-colors"
            >
              <ArrowUp size={18} />
              Pay Driver
            </button>
          </div>
        </div>

        {/* Top Up Form */}
        {showTopUp && (
          <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
            <h3 className="font-bold text-gray-900 mb-4">Top Up Wallet</h3>
            <div className="mb-4">
              <label className="text-xs font-bold text-gray-700 mb-2 block">Amount (₦)</label>
              <input
                type="number"
                value={topUpAmount}
                onChange={(e) => setTopUpAmount(e.target.value)}
                placeholder="Enter amount"
                className="w-full border text-black border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowTopUp(false);
                  setTopUpAmount("");
                }}
                className="flex-1 border border-gray-300 text-gray-900 font-bold py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button className="flex-1 bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                Confirm
              </button>
            </div>
          </div>
        )}

        {/* Transactions */}
        <div>
          <h3 className="font-bold text-gray-900 mb-3">Recent Transactions</h3>
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="border-b border-gray-200 last:border-0 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transaction.type === "credit" ? "bg-green-50" : "bg-red-50"
                    }`}
                  >
                    {transaction.type === "credit" ? (
                      <ArrowDown size={20} className="text-green-600" />
                    ) : (
                      <ArrowUp size={20} className="text-red-600" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{transaction.description}</p>
                    <p className="text-xs text-gray-500">{transaction.time}</p>
                  </div>
                </div>
                <p className={`font-bold ${transaction.type === "credit" ? "text-green-600" : "text-red-600"}`}>
                  {transaction.type === "credit" ? "+" : "-"}₦{Math.abs(transaction.amount).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <CompanyBottomNavigation activeTab="wallet" />
    </div>
  );
};

export default CompanyWalletPage;
