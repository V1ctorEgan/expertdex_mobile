import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { GhostButton } from "../../../components/ui/GhostButton.jsx";

/**
 * DriverDashboardHome — Main driver dashboard.
 * Persistent map shell (placeholder) with:
 * - Earnings today + online/offline toggle (fixed header)
 * - Map area (full screen, never unmounted)
 * - Job request sheet (draggable bottom sheet)
 * - Fixed bottom navigation
 *
 * This is the operational center for driver work.
 */
export function DriverDashboardHome() {
  const [isOnline, setIsOnline] = useState(false);
  const [earningsToday, setEarningsToday] = useState(2450.5);
  const [nearbyRequests, setNearbyRequests] = useState([
    { id: 1, distance: 2.3, pickup: "123 Main St", dropoff: "456 Park Ave", amount: 850, time: 18 },
    { id: 2, distance: 4.1, pickup: "789 Oak Ave", dropoff: "321 Pine Rd", amount: 1200, time: 25 },
  ]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [sheetHeight, setSheetHeight] = useState("collapsed");

  const toggleOnline = () => {
    setIsOnline(!isOnline);
    console.log("Driver online status toggled:", !isOnline);
  };

  const handleAcceptRequest = (request) => {
    console.log("Driver accepted request:", request);
    setSelectedRequest(null);
    setSheetHeight("collapsed");
  };

  const handleRejectRequest = (request) => {
    console.log("Driver rejected request:", request);
    setNearbyRequests(nearbyRequests.filter((r) => r.id !== request.id));
  };

  return (
    <div className="relative min-h-screen w-full bg-white">
      {/* Fixed Header - Earnings & Online Toggle */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="sticky top-0 z-30 border-b border-(--color-border) bg-white px-4 py-4 shadow-sm"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-(--color-text-secondary)">
              Today's Earnings
            </p>
            <h1 className="text-2xl font-bold text-(--color-text-primary)">
              ₦{earningsToday.toFixed(2)}
            </h1>
          </div>
          <button
            onClick={toggleOnline}
            className={`flex items-center gap-2 rounded-full px-4 py-2 font-semibold transition ${
              isOnline
                ? "bg-(--color-primary) text-white"
                : "border border-(--color-border) bg-white text-(--color-text-secondary)"
            }`}
          >
            <span className={`h-2 w-2 rounded-full ${isOnline ? "bg-white" : "bg-(--color-border)"}`} />
            {isOnline ? "Online" : "Offline"}
          </button>
        </div>
      </motion.div>

      {/* Map Area Placeholder */}
      <div className="relative h-96 w-full bg-slate-100 flex items-center justify-center border-b border-(--color-border)">
        <div className="text-center">
          <p className="text-sm text-(--color-text-secondary)">Google Map will go here</p>
          <p className="text-xs text-(--color-text-secondary) mt-2">Persistent map (never unmounted)</p>
        </div>
      </div>

      {/* Nearby Requests List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="space-y-2 px-4 py-4"
      >
        <h2 className="text-sm font-semibold text-(--color-text-primary)">Nearby Requests</h2>
        {nearbyRequests.length === 0 ? (
          <p className="text-sm text-(--color-text-secondary)">No nearby requests at this time</p>
        ) : (
          nearbyRequests.map((request) => (
            <motion.button
              key={request.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedRequest(request)}
              className="w-full rounded-2xl border border-(--color-border) bg-white p-3 text-left transition hover:border-(--color-primary) hover:shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-primary)">
                    {request.distance} mi away
                  </p>
                  <p className="mt-1 text-sm font-semibold text-(--color-text-primary)">
                    From {request.pickup}
                  </p>
                  <p className="text-xs text-(--color-text-secondary)">To {request.dropoff}</p>
                  <p className="mt-2 text-xs text-(--color-text-secondary)">
                    Est. {request.time} min
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-(--color-primary)">₦{request.amount}</p>
                </div>
              </div>
            </motion.button>
          ))
        )}
      </motion.div>

      {/* Request Detail Modal (Placeholder) */}
      {selectedRequest && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-black/40 flex items-end"
          onClick={() => setSelectedRequest(null)}
        >
          <motion.div
            initial={{ y: 400 }}
            animate={{ y: 0 }}
            exit={{ y: 400 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full rounded-t-4xl border border-(--color-border) bg-white p-6"
          >
            <div className="mb-4 flex items-center justify-center">
              <div className="h-1 w-12 rounded-full bg-(--color-border)" />
            </div>

            <h2 className="text-xl font-bold text-(--color-text-primary)">Request Details</h2>
            <p className="mt-1 text-sm text-(--color-text-secondary)">
              Review the delivery details before accepting.
            </p>

            <div className="mt-4 space-y-3 rounded-2xl bg-slate-50 p-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary)">
                  Pickup
                </p>
                <p className="text-sm font-semibold text-(--color-text-primary)">
                  {selectedRequest.pickup}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary)">
                  Dropoff
                </p>
                <p className="text-sm font-semibold text-(--color-text-primary)">
                  {selectedRequest.dropoff}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary)">
                  Amount
                </p>
                <p className="text-lg font-bold text-(--color-primary)">₦{selectedRequest.amount}</p>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <GhostButton
                type="button"
                className="flex-1 rounded-3xl"
                onClick={() => {
                  handleRejectRequest(selectedRequest);
                  setSelectedRequest(null);
                }}
              >
                Reject
              </GhostButton>
              <PrimaryButton
                type="button"
                className="flex-1 rounded-3xl"
                onClick={() => handleAcceptRequest(selectedRequest)}
              >
                Accept
              </PrimaryButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
