import { useState } from "react";
import { motion } from "framer-motion";

/**
 * DriverActivityPage — Trip history and active trips management.
 */
export function DriverActivityPage() {
  const [activeTab, setActiveTab] = useState("active");
  const [trips] = useState([
    {
      id: 1,
      from: "123 Main St",
      to: "456 Park Ave",
      amount: 850,
      time: "10:30 AM",
      status: "completed",
      distance: 2.3,
    },
    {
      id: 2,
      from: "789 Oak Ave",
      to: "321 Pine Rd",
      amount: 1200,
      time: "11:45 AM",
      status: "completed",
      distance: 4.1,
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
          <h1 className="text-2xl font-bold text-(--color-text-primary)">Activity</h1>
          <p className="text-sm text-(--color-text-secondary)">Manage your trips and deliveries</p>
        </motion.div>

        {/* Tab Selection */}
        <div className="flex gap-2 rounded-2xl bg-slate-100 p-1">
          {["active", "completed"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 rounded-xl py-2 px-3 text-sm font-semibold transition ${
                activeTab === tab
                  ? "bg-white text-(--color-primary) shadow-sm"
                  : "text-(--color-text-secondary)"
              }`}
            >
              {tab === "active" ? "Active" : "Completed"}
            </button>
          ))}
        </div>

        {/* Trips List */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="space-y-2"
        >
          {trips.length === 0 ? (
            <p className="text-sm text-(--color-text-secondary) text-center py-8">
              No {activeTab} trips
            </p>
          ) : (
            trips.map((trip) => (
              <motion.div
                key={trip.id}
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-(--color-border) bg-white p-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-primary)">
                      {trip.distance} mi
                    </p>
                    <p className="mt-1 text-sm font-semibold text-(--color-text-primary)">
                      {trip.from}
                    </p>
                    <p className="text-xs text-(--color-text-secondary)">↓ {trip.to}</p>
                    <p className="mt-2 text-xs text-(--color-text-secondary)">{trip.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-(--color-primary)">₦{trip.amount}</p>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary) mt-2">
                      {trip.status}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </motion.div>
      </div>
    </div>
  );
}
