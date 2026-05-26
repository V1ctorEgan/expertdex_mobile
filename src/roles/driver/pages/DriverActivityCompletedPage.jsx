import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Star } from "lucide-react";

/**
 * DriverActivityCompletedPage — Completed trips history.
 */
export function DriverActivityCompletedPage() {
  const navigate = useNavigate();
  const [completedTrips] = useState([
    {
      id: 101,
      from: "123 Main St",
      to: "456 Park Ave",
      amount: 850,
      distance: 2.3,
      vehicleType: "Mini Van",
      date: "2024-05-22",
      rating: 5,
    },
    {
      id: 102,
      from: "789 Oak Ave",
      to: "321 Pine Rd",
      amount: 1200,
      distance: 4.1,
      vehicleType: "Standard Van",
      date: "2024-05-21",
      rating: 4,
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
            <h1 className="text-lg font-bold text-(--color-text-primary)">Completed Trips</h1>
            <p className="text-xs text-(--color-text-secondary)">{completedTrips.length} trips completed</p>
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
        {completedTrips.length === 0 ? (
          <p className="text-sm text-(--color-text-secondary) text-center py-8">No completed trips</p>
        ) : (
          completedTrips.map((trip) => (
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
                    <div className="mt-1 flex items-center justify-end gap-1">
                      {Array.from({ length: trip.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-(--color-text-secondary)">{new Date(trip.date).toLocaleDateString()}</p>
              </div>
            </motion.button>
          ))
        )}
      </motion.div>
    </div>
  );
}
