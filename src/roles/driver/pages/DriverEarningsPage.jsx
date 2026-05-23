import { useState } from "react";
import { motion } from "framer-motion";

/**
 * DriverEarningsPage — Daily, weekly, and overall earnings overview.
 */
export function DriverEarningsPage() {
  const [period, setPeriod] = useState("daily");
  const [earnings] = useState({
    daily: {
      total: 2450.5,
      breakdown: [
        { label: "Deliveries", amount: 2100 },
        { label: "Tips", amount: 250 },
        { label: "Bonuses", amount: 100.5 },
      ],
    },
    weekly: {
      total: 15340.25,
      breakdown: [
        { label: "Deliveries", amount: 13500 },
        { label: "Tips", amount: 1400 },
        { label: "Bonuses", amount: 440.25 },
      ],
    },
  });

  const current = earnings[period];

  return (
    <div className="min-h-screen bg-white px-4 py-6">
      <div className="mx-auto max-w-md space-y-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h1 className="text-2xl font-bold text-(--color-text-primary)">Earnings</h1>
          <p className="text-sm text-(--color-text-secondary)">Your income breakdown</p>
        </motion.div>

        {/* Period Tabs */}
        <div className="flex gap-2 rounded-2xl bg-slate-100 p-1">
          {["daily", "weekly"].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`flex-1 rounded-xl py-2 px-3 text-sm font-semibold transition ${
                period === p
                  ? "bg-white text-(--color-primary) shadow-sm"
                  : "text-(--color-text-secondary)"
              }`}
            >
              {p === "daily" ? "Today" : "This Week"}
            </button>
          ))}
        </div>

        {/* Total Earnings Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="rounded-3xl border border-(--color-border) bg-gradient-to-br from-blue-50 to-white p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-(--color-text-secondary)">
            Total {period === "daily" ? "Today" : "This Week"}
          </p>
          <h2 className="mt-2 text-4xl font-bold text-(--color-primary)">
            ₦{current.total.toFixed(2)}
          </h2>
        </motion.div>

        {/* Earnings Breakdown */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.15 }}
          className="space-y-2"
        >
          {current.breakdown.map((item, idx) => (
            <div
              key={item.label}
              className="flex items-center justify-between rounded-2xl border border-(--color-border) bg-white p-4"
            >
              <p className="text-sm font-semibold text-(--color-text-primary)">{item.label}</p>
              <p className="text-sm font-bold text-(--color-primary)">₦{item.amount.toFixed(2)}</p>
            </div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => console.log("Driver viewed payout details")}
          className="w-full rounded-3xl border border-(--color-border) bg-white px-4 py-3 text-sm font-semibold text-(--color-primary) transition hover:bg-blue-50"
        >
          Request Payout
        </motion.button>
      </div>
    </div>
  );
}
