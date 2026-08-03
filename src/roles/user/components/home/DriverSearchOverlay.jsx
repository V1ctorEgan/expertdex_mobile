import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useLayoutEffect } from "react";
import { Phone,X, AlertTriangle, CheckCircle, RotateCcw, Truck } from "lucide-react";
import { Button } from "../../../../components/common/Button.jsx";
import { RIDE_STATES, getCancelFee } from "../../services/ride/rideService.js";

const NAV_HEIGHT = 74;

function RadarPulse() {
  return (
    <div className="relative mx-auto flex h-28 w-28 items-center justify-center">
      <span className="radar-ring radar-ring-1 absolute rounded-full border-2 border-[#002A98]/30" />
      <span className="radar-ring radar-ring-2 absolute rounded-full border-2 border-[#002A98]/30" />
      <span className="radar-ring radar-ring-3 absolute rounded-full border-2 border-[#002A98]/30" />
      <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#002A98] shadow-lg">
        <Truck className="h-7 w-7 text-white" strokeWidth={2} />
      </span>
      <style>{`
        @keyframes radar-ping {
          0% { transform: scale(0.6); opacity: 0.8; }
          100% { transform: scale(1.4); opacity: 0; }
        }
        .radar-ring {
          width: 72px;
          height: 72px;
          animation: radar-ping 2.4s ease-out infinite;
        }
        .radar-ring-1 { animation-delay: 0s; }
        .radar-ring-2 { width: 108px; height: 108px; animation-delay: 0.6s; }
        .radar-ring-3 { width: 144px; height: 144px; animation-delay: 1.2s; }
      `}</style>
    </div>
  );
}

function CancelFeeModal({ isOpen, fee, driverDistanceKm, onAccept, onContinue, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 px-4 pb-28">
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl"
      >
        <div className="mb-4 flex items-start gap-3">
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-orange-100">
            <AlertTriangle className="h-5 w-5 text-[#FF9500]" />
          </span>
          <div>
            <h3 className="text-lg font-bold text-[#111827]">Cancel this ride?</h3>
            <p className="mt-1 text-sm leading-relaxed text-[#6B7280]">
              Your driver has already travelled{" "}
              <span className="font-semibold text-[#111827]">{driverDistanceKm.toFixed(1)} km</span>.
              A cancellation fee of{" "}
              <span className="font-semibold text-[#111827]">₦{fee.toLocaleString()}</span> will be
              deducted from your payment.
            </p>
          </div>
        </div>
        <div className="space-y-3">
          <Button variant="danger" onClick={onAccept}>
            Yes, accept charges & cancel
          </Button>
          <Button variant="outline" onClick={onContinue}>
            Continue ride
          </Button>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2 text-sm font-semibold text-[#6B7280]"
          >
            Go back
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export function DriverSearchOverlay({
  isOpen,
  rideState,
  ride,
  driver,
  driverDistanceKm = 0,
  onCancelRide,
  onStartAnotherJob,
  onConfirmJobDone,
  onDisputeJob,
  onSimulateDriverFinished,
}) {
  const collapsedH = 38;
  const getHalfHeight = () => {
    const available = window.innerHeight - NAV_HEIGHT - 40;
    return Math.round(available * 0.55);
  };
  const getMaxHeight = () => Math.max(window.innerHeight - NAV_HEIGHT - 40, 480);

  const [sheetHeight, setSheetHeight] = useState(() => getHalfHeight());
  const [sheetState, setSheetState] = useState("half");
  const [showCancelModal, setShowCancelModal] = useState(false);
  const startHeightRef = useRef(sheetHeight);
  const halfRef = useRef(0);
  const maxRef = useRef(0);

  useLayoutEffect(() => {
    const compute = () => {
      halfRef.current = getHalfHeight();
      maxRef.current = getMaxHeight();
      if (sheetState === "half") setSheetHeight(halfRef.current);
      else if (sheetState === "expanded") setSheetHeight(maxRef.current);
      else setSheetHeight(collapsedH);
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, [sheetState]);

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const contentVisible = sheetHeight > collapsedH + 20;
  const cancelFee = getCancelFee(driverDistanceKm);

  const handleCancelClick = () => {
    if (driverDistanceKm > 0) {
      setShowCancelModal(true);
    } else {
      onCancelRide?.(false);
    }
  };

  const handleCallDriver = () => {
    if (driver?.phone) {
      window.location.href = `tel:${driver.phone}`;
    }
  };

  const renderContent = () => {
    if (rideState === RIDE_STATES.SEARCHING) {
      return (
        <div className="flex flex-col items-center px-6 py-6 text-center">
          <RadarPulse />
          <h2 className="mt-6 text-xl font-bold text-[#111827]">Searching for a driver</h2>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#6B7280]">
            Finding the nearest available driver for your pickup…
          </p>
          {ride?.pickup && (
            <div className="mt-6 w-full rounded-2xl border border-[#E5E7EB] bg-[#F7F8FA] p-4 text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#6B7280]">
                Your route
              </p>
              <p className="mt-2 text-sm font-semibold text-[#111827]">{ride.pickup}</p>
              <div className="my-2 ml-1 h-4 border-l-2 border-dashed border-[#002A98]/40" />
              <p className="text-sm font-semibold text-[#111827]">{ride.dropoff}</p>
            </div>
          )}
        </div>
      );
    }

    if (rideState === RIDE_STATES.DRIVER_FOUND || rideState === RIDE_STATES.IN_PROGRESS) {
      return (
        <div className="px-5 py-4">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-[#002A98]/10 text-lg font-bold text-[#002A98]">
              {driver?.name?.charAt(0) || "D"}
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="truncate text-lg font-bold text-[#111827]">{driver?.name}</h2>
              <p className="text-sm text-[#6B7280]">
                {driver?.vehicle} · {driver?.plate}
              </p>
              <p className="text-xs text-[#6B7280]">
                ★ {driver?.rating} · {driver?.trips} trips
              </p>
            </div>
            <button
              type="button"
              onClick={handleCallDriver}
              className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#002A98] text-white shadow-md"
              aria-label="Call driver"
            >
              <Phone className="h-5 w-5" />
            </button>
          </div>

          <div className="mb-5 grid grid-cols-3 gap-3">
            {[
              { label: "ETA", value: driver?.eta || "—" },
              { label: "Distance", value: driver?.distance || "—" },
              { label: "Arrives in", value: driver?.eta || "—" },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="rounded-2xl border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-3 text-center"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
                  {label}
                </p>
                <p className="mt-1 text-sm font-bold text-[#111827]">{value}</p>
              </div>
            ))}
          </div>

          <div className="mb-4 rounded-2xl border border-[#E5E7EB] bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#6B7280]">
              Route
            </p>
            <p className="mt-2 text-sm font-semibold text-[#111827]">{ride?.pickup}</p>
            <div className="my-2 ml-1 h-4 border-l-2 border-dashed border-[#002A98]/40" />
            <p className="text-sm font-semibold text-[#111827]">{ride?.dropoff}</p>
          </div>

          <div className="space-y-3">
            <Button variant="outline" onClick={handleCancelClick}>
              Cancel ride
            </Button>
            <Button variant="secondary" onClick={onStartAnotherJob}>
              <RotateCcw className="h-4 w-4" />
              Start another job
            </Button>
          </div>

          {/* Dev/demo trigger — remove or hide behind env flag when backend is live */}
          <div className="mt-5 rounded-2xl border border-dashed border-[#E5E7EB] bg-[#F7F8FA] p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#6B7280]">
              Demo controls
            </p>
            <Button className="w-full" onClick={onSimulateDriverFinished}>
              Driver has finished — tap to confirm
            </Button>
          </div>
        </div>
      );
    }

    if (rideState === RIDE_STATES.AWAITING_CONFIRMATION) {
      return (
        <div className="px-5 py-6 text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="h-9 w-9 text-green-600" />
          </span>
          <h2 className="mt-4 text-xl font-bold text-[#111827]">Job completed</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
            Your driver has finished the delivery. Confirm to release{" "}
            <span className="font-semibold text-[#111827]">₦{ride?.amount}</span> to the driver.
          </p>

          <div className="mt-5 rounded-2xl border border-[#E5E7EB] bg-[#F7F8FA] p-4 text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#6B7280]">
              Job 1 · {ride?.vehicle}
            </p>
            <p className="mt-2 text-sm text-[#111827]">{ride?.pickup}</p>
            <p className="text-sm text-[#6B7280]">→ {ride?.dropoff}</p>
          </div>

          <div className="mt-6 space-y-3">
            <Button onClick={onConfirmJobDone}>
              Confirm — release payment to driver
            </Button>
            <Button variant="outline" onClick={onDisputeJob}>
              Job is not done
            </Button>
          </div>
        </div>
      );
    }

    return null;
  };

  const onHandleDragStart = () => {
    startHeightRef.current = sheetHeight;
  };

  const onHandleDrag = (_event, info) => {
    const next = clamp(
      startHeightRef.current - info.offset.y,
      collapsedH,
      maxRef.current || 700
    );
    setSheetHeight(next);
  };

  const onHandleDragEnd = (_event, info) => {
    const half = halfRef.current;
    const max = maxRef.current || 700;
    const next = clamp(startHeightRef.current - info.offset.y, collapsedH, max);
    const vy = info.velocity.y;

    let nextState;
    if (vy > 400) nextState = "collapsed";
    else if (vy < -400) nextState = "expanded";
    else {
      const distToCollapsed = Math.abs(next - collapsedH);
      const distToHalf = Math.abs(next - half);
      const distToMax = Math.abs(next - max);
      const minDist = Math.min(distToCollapsed, distToHalf, distToMax);
      if (minDist === distToCollapsed) nextState = "collapsed";
      else if (minDist === distToHalf) nextState = "half";
      else nextState = "expanded";
    }

    setSheetState(nextState);
    if (nextState === "collapsed") setSheetHeight(collapsedH);
    else if (nextState === "half") setSheetHeight(half);
    else setSheetHeight(max);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: halfRef.current || getHalfHeight() }}
            animate={{ height: sheetHeight }}
            exit={{ height: collapsedH }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed inset-x-0 z-50 mx-auto max-w-md overflow-hidden rounded-t-3xl bg-white shadow-[0_-8px_40px_rgba(17,24,39,0.12)]"
            style={{ bottom: `${NAV_HEIGHT}px` }}
          >
            <div className="flex h-full flex-col">
              <motion.div
                drag="y"
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={0}
                dragMomentum={false}
                onDragStart={onHandleDragStart}
                onDrag={onHandleDrag}
                onDragEnd={onHandleDragEnd}
                className="relative z-10 cursor-grab px-5 pt-4 pb-2 flex-shrink-0"
              >
                <div className="flex items-center justify-center">
                  <div className="h-1.5 w-14 rounded-full bg-[#E5E7EB]" />
                </div>
              </motion.div>

              <div
                className={`flex-1 min-h-0 overflow-y-auto transition-opacity duration-150 ${
                  contentVisible ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                {renderContent()}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CancelFeeModal
        isOpen={showCancelModal}
        fee={cancelFee}
        driverDistanceKm={driverDistanceKm}
        onAccept={() => {
          setShowCancelModal(false);
          onCancelRide?.(true);
        }}
        onContinue={() => setShowCancelModal(false)}
        onClose={() => setShowCancelModal(false)}
      />
    </>
  );
}

export default DriverSearchOverlay;
