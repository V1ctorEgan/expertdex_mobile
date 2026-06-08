import { motion, AnimatePresence } from "framer-motion";
import { Phone, CheckCircle2, Clock, MapPin, Navigation, Package, ChevronRight, X } from "lucide-react";
import { useState, useLayoutEffect, useRef } from "react";

const NAV_HEIGHT = 74;

/**
 * DriverJobSheet
 *
 * Same draggable bottom sheet pattern as WhereToOverlay.
 * Three states:
 *   "idle"    — driver is online, shows list of available jobs
 *   "active"  — driver accepted a job, shows job details + Complete button
 *   "pending" — driver tapped Complete, waiting for customer to confirm
 *
 * Props:
 *   isOpen         boolean
 *   jobs           Job[]          — list of available jobs from backend
 *   activeJob      Job | null     — currently accepted job
 *   jobState       "idle" | "active" | "pending"
 *   onAccept       (job) => void
 *   onReject       (job) => void
 *   onComplete     () => void
 *   onCall         (phone) => void
 */
export function DriverJobSheet({
  isOpen,
  jobs = [],
  activeJob,
  jobState = "idle",
  onAccept,
  onReject,
  onComplete,
  onCall,
}) {
  const [selectedJob, setSelectedJob] = useState(null);

  // ── Sheet height logic (same as WhereToOverlay) ───────────────────────────
  const getHalfHeight = () => Math.round((window.innerHeight - NAV_HEIGHT - 40) * 0.52);
  const getMaxHeight  = () => Math.max(window.innerHeight - NAV_HEIGHT - 40, 520);
  const collapsedH    = 38;

  const [sheetHeight, setSheetHeight] = useState(() => getHalfHeight());
  const [sheetState,  setSheetState]  = useState("half");
  const startHeightRef = useRef(sheetHeight);
  const halfRef        = useRef(0);
  const maxRef         = useRef(0);

  useLayoutEffect(() => {
    const compute = () => {
      halfRef.current = getHalfHeight();
      maxRef.current  = getMaxHeight();
      if      (sheetState === "half")     setSheetHeight(halfRef.current);
      else if (sheetState === "expanded") setSheetHeight(maxRef.current);
      else                                setSheetHeight(collapsedH);
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, [sheetState]);

  // Expand to half automatically when job state changes
  useLayoutEffect(() => {
    setSheetState("half");
    setSheetHeight(halfRef.current || getHalfHeight());
  }, [jobState]);

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const onHandleDragStart = () => { startHeightRef.current = sheetHeight; };
  const onHandleDrag = (_e, info) => {
    setSheetHeight(clamp(startHeightRef.current - info.offset.y, collapsedH, maxRef.current || 700));
  };
  const onHandleDragEnd = (_e, info) => {
    const half = halfRef.current;
    const max  = maxRef.current || 700;
    const next = clamp(startHeightRef.current - info.offset.y, collapsedH, max);
    const vy   = info.velocity.y;
    let nextState;
    if      (vy >  400) nextState = "collapsed";
    else if (vy < -400) nextState = "expanded";
    else {
      const d = (s) => Math.abs(next - s);
      const m = Math.min(d(collapsedH), d(half), d(max));
      nextState = m === d(collapsedH) ? "collapsed" : m === d(half) ? "half" : "expanded";
    }
    setSheetState(nextState);
    if      (nextState === "collapsed") setSheetHeight(collapsedH);
    else if (nextState === "half")      setSheetHeight(half);
    else                                setSheetHeight(max);
  };
  const handleHandleTap = () => {
    if      (sheetState === "collapsed") { setSheetState("half");     setSheetHeight(halfRef.current); }
    else if (sheetState === "half")      { setSheetState("expanded"); setSheetHeight(maxRef.current); }
    else                                 { setSheetState("half");     setSheetHeight(halfRef.current); }
  };

  const contentVisible = sheetHeight > collapsedH + 20;

  // ── Job detail modal ──────────────────────────────────────────────────────
  const JobDetailModal = ({ job, onClose }) => (
    <AnimatePresence>
      {job && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-[60]"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="fixed inset-x-0 z-[70] mx-auto max-w-md rounded-t-3xl bg-white flex flex-col"
            style={{ bottom: "74px", maxHeight: "calc(100vh - 74px - 24px)" }}
          >
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain scroll-smooth px-5 pb-4 pt-5">
              {/* Handle */}
              <div className="flex justify-center mb-4">
                <div className="h-1.5 w-12 rounded-full bg-slate-200" />
              </div>

              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#002A98]">
                    {job.vehicleType}
                  </p>
                  <h3 className="text-xl font-bold text-slate-900 mt-0.5">Job Details</h3>
                </div>
                <button onClick={onClose}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Route */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 mb-3 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#00d4aa]/20">
                    <div className="h-2 w-2 rounded-full bg-[#00d4aa]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Pickup</p>
                    <p className="text-sm font-semibold text-slate-900 mt-0.5">{job.pickup}</p>
                    <p className="text-xs text-slate-500 mt-0.5">ETA: {job.pickupETA}</p>
                  </div>
                </div>
                <div className="ml-3 border-l-2 border-dashed border-slate-300 h-4" />
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#e63946]/20">
                    <div className="h-2 w-2 rounded-full bg-[#e63946]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Drop-off</p>
                    <p className="text-sm font-semibold text-slate-900 mt-0.5">{job.dropoff}</p>
                    <p className="text-xs text-slate-500 mt-0.5">~{job.tripDuration}</p>
                  </div>
                </div>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-3 gap-2 mb-3">
                {[
                  { label: "Distance",  value: `${job.distance} km` },
                  { label: "Duration",  value: job.tripDuration },
                  { label: "Parcel",    value: job.parcelType },
                ].map((s) => (
                  <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                    <p className="text-xs text-slate-400 mb-1">{s.label}</p>
                    <p className="text-sm font-bold text-slate-800 leading-tight">{s.value}</p>
                  </div>
                ))}
              </div>

              {/* Fare */}
              <div className="rounded-2xl bg-[#002A98] px-5 py-4 mb-3 flex items-center justify-between">
                <p className="text-sm font-semibold text-white/70">Trip Fare</p>
                <p className="text-2xl font-bold text-white">₦{job.amount.toLocaleString()}</p>
              </div>

              {/* Customer */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-0.5">Customer</p>
                  <p className="text-sm font-bold text-slate-900">{job.customerName}</p>
                  <p className="text-xs text-slate-500">{job.customerPhone}</p>
                </div>
                <button
                  onClick={() => onCall?.(job.customerPhone)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#002A98]/10 text-[#002A98] hover:bg-[#002A98]/20 transition"
                >
                  <Phone className="h-4 w-4" />
                </button>
              </div>

            </div>
            {/* Sticky action buttons — always visible, never scrolled away */}
            <div className="flex-shrink-0 flex gap-3 px-5 pb-5 pt-3 border-t border-slate-100 bg-white">
              <button
                onClick={() => { onReject?.(job); onClose(); }}
                className="flex-1 rounded-2xl border-2 border-slate-200 bg-white py-3.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
              >
                Reject
              </button>
              <button
                onClick={() => { onAccept?.(job); onClose(); }}
                className="flex-[2] rounded-2xl bg-[#002A98] py-3.5 text-sm font-semibold text-white hover:bg-[#001f7a] transition"
              >
                Accept Job
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  // ── Render: idle — job list ───────────────────────────────────────────────
  const renderIdle = () => (
    <div className="space-y-3 px-5 pb-24">
      <div className="mb-1">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Available Jobs</p>
        <h2 className="text-2xl font-bold text-slate-900">
          {jobs.length} request{jobs.length !== 1 ? "s" : ""}
        </h2>
      </div>
      {jobs.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
            <Package className="h-6 w-6 text-slate-400" />
          </div>
          <p className="text-sm font-semibold text-slate-700">No jobs nearby</p>
          <p className="text-xs text-slate-400 mt-1">New requests will appear here</p>
        </div>
      ) : (
        jobs.map((job) => (
          <motion.button
            key={job.id}
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedJob(job)}
            className="w-full text-left rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:border-[#002A98]/30 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#002A98]">
                    {job.vehicleType}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-slate-300" />
                  <span className="text-xs text-slate-400">{job.distance} km</span>
                </div>
                <p className="text-sm font-semibold text-slate-900 truncate">
                  {job.pickup} → {job.dropoff}
                </p>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="h-3 w-3" />{job.pickupETA} away
                  </span>
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <Package className="h-3 w-3" />{job.parcelType}
                  </span>
                </div>
              </div>
              <div className="flex-shrink-0 text-right">
                <p className="text-lg font-bold text-[#002A98]">₦{job.amount.toLocaleString()}</p>
                <ChevronRight className="h-4 w-4 text-slate-400 ml-auto mt-1" />
              </div>
            </div>
          </motion.button>
        ))
      )}
    </div>
  );

  // ── Render: active job ────────────────────────────────────────────────────
  const renderActive = () => (
    <div className="px-5 pb-24 space-y-3">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#002A98]">Active Job</p>
        <h2 className="text-xl font-bold text-slate-900 mt-0.5">
          {activeJob?.pickup} → {activeJob?.dropoff}
        </h2>
      </div>

      {/* Route card */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
        <div className="flex items-center gap-3">
          <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#00d4aa]/20">
            <div className="h-2 w-2 rounded-full bg-[#00d4aa]" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-slate-400">Pickup</p>
            <p className="text-sm font-semibold text-slate-900">{activeJob?.pickup}</p>
          </div>
          <span className="text-xs font-medium text-slate-500">{activeJob?.pickupETA}</span>
        </div>
        <div className="ml-3 border-l-2 border-dashed border-slate-300 h-3" />
        <div className="flex items-center gap-3">
          <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#e63946]/20">
            <div className="h-2 w-2 rounded-full bg-[#e63946]" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-slate-400">Drop-off</p>
            <p className="text-sm font-semibold text-slate-900">{activeJob?.dropoff}</p>
          </div>
          <span className="text-xs font-medium text-slate-500">{activeJob?.tripDuration}</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <p className="text-xs text-slate-400">Distance</p>
          <p className="text-lg font-bold text-[#002A98]">{activeJob?.distance} km</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <p className="text-xs text-slate-400">Fare</p>
          <p className="text-lg font-bold text-[#002A98]">₦{activeJob?.amount?.toLocaleString()}</p>
        </div>
      </div>

      {/* Customer + call */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-400 mb-0.5">Customer</p>
          <p className="text-sm font-bold text-slate-900">{activeJob?.customerName}</p>
          <p className="text-xs text-slate-500">{activeJob?.customerPhone}</p>
        </div>
        <button
          onClick={() => onCall?.(activeJob?.customerPhone)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#002A98] text-white shadow-md hover:bg-[#001f7a] transition"
        >
          <Phone className="h-4 w-4" />
        </button>
      </div>

      {/* Complete button */}
      <button
        onClick={onComplete}
        className="w-full rounded-2xl bg-[#002A98] py-4 text-base font-semibold text-white hover:bg-[#001f7a] transition flex items-center justify-center gap-2"
      >
        <CheckCircle2 className="h-5 w-5" />
        Mark Job Complete
      </button>
    </div>
  );

  // ── Render: pending confirmation ──────────────────────────────────────────
  const renderPending = () => (
    <div className="px-5 pb-24 flex flex-col items-center text-center">
      <div className="mt-4 mb-5">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100"
        >
          <Clock className="h-8 w-8 text-amber-500" />
        </motion.div>
        <h2 className="text-xl font-bold text-slate-900">Waiting for Confirmation</h2>
        <p className="text-sm text-slate-500 mt-2 max-w-xs mx-auto">
          Job marked complete. Waiting for the customer to confirm delivery and release payment.
        </p>
      </div>

      {/* Job summary */}
      <div className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 mb-4 text-left">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400">Completed route</p>
            <p className="text-sm font-bold text-slate-900 mt-0.5">
              {activeJob?.pickup} → {activeJob?.dropoff}
            </p>
          </div>
          <p className="text-xl font-bold text-[#002A98]">₦{activeJob?.amount?.toLocaleString()}</p>
        </div>
      </div>

      {/* Call customer while waiting */}
      <button
        onClick={() => onCall?.(activeJob?.customerPhone)}
        className="w-full rounded-2xl border-2 border-slate-200 bg-white py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition flex items-center justify-center gap-2"
      >
        <Phone className="h-4 w-4" />
        Call Customer
      </button>

      <p className="text-xs text-slate-400 mt-4">
        Payment will be released once the customer confirms.
      </p>
    </div>
  );

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: halfRef.current || getHalfHeight() }}
            animate={{ height: sheetHeight }}
            exit={{ height: collapsedH, opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed inset-x-0 z-50 mx-auto max-w-md overflow-hidden rounded-t-3xl bg-white shadow-[0_-8px_40px_rgba(17,24,39,0.14)]"
            style={{ bottom: `${NAV_HEIGHT}px` }}
          >
            <div className="flex h-full flex-col">
              {/* Drag handle */}
              <motion.div
                drag="y"
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={0}
                dragMomentum={false}
                onTap={handleHandleTap}
                onDragStart={onHandleDragStart}
                onDrag={onHandleDrag}
                onDragEnd={onHandleDragEnd}
                className="flex-shrink-0 cursor-grab px-5 pt-4 pb-2 touch-none"
              >
                <div className="flex items-center justify-center">
                  <div className="h-1.5 w-14 rounded-full bg-slate-300" />
                </div>
              </motion.div>

              {/* Content */}
              <div className={`flex-1 min-h-0 overflow-y-auto overscroll-contain scroll-smooth transition-opacity duration-150 ${
                contentVisible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
              }`}>
                {jobState === "idle"    && renderIdle()}
                {jobState === "active"  && renderActive()}
                {jobState === "pending" && renderPending()}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Job detail modal */}
      <JobDetailModal job={selectedJob} onClose={() => setSelectedJob(null)} />
    </>
  );
}

export default DriverJobSheet;
