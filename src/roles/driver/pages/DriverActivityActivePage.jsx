import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

/**
 * DriverActivityActivePage — Active trips only.
 */
export function DriverActivityActivePage() {
  const navigate = useNavigate();
  const [activeTrips] = useState([
    {
      id: 1,
      from: "123 Main St",
      to: "456 Park Ave",
      amount: 850,
      time: "En route",
      distance: 2.3,
      status: "in_progress",
      vehicleType: "Mini Van",
      date: "2024-05-23",
    },
  ]);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 z-20 border-b border-(--color-border) bg-white px-4 py-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/driver/activity")}
            className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-(--color-background)"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-(--color-text-primary)">Active Trips</h1>
            <p className="text-xs text-(--color-text-secondary)">{activeTrips.length} trip in progress</p>
          </div>
        </div>
      </div>

      {/* Trips List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="space-y-2 px-4 py-4"
      >
        {activeTrips.length === 0 ? (
          <p className="text-sm text-(--color-text-secondary) text-center py-8">No active trips</p>
        ) : (
          activeTrips.map((trip) => (
            <motion.button
              key={trip.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => navigate(`/driver/activity/${trip.id}`)}
              className="w-full text-left rounded-2xl border border-(--color-border) bg-white p-4 transition"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-primary)">
                      {trip.vehicleType} • {trip.distance} km
                    </p>
                    <p className="mt-1 text-sm font-semibold text-(--color-text-primary)">{trip.from}</p>
                    <p className="text-xs text-(--color-text-secondary)">↓ {trip.to}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-(--color-primary)">₦{trip.amount}</p>
                    <p className="text-xs font-semibold text-(--color-primary) mt-1">{trip.time}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-(--color-text-secondary)">
                  <span>{new Date(trip.date).toLocaleDateString()}</span>
                  <span className="font-semibold text-green-600">● In Progress</span>
                </div>
              </div>
            </motion.button>
          ))
        )}
      </motion.div>
    </div>
  );
}
