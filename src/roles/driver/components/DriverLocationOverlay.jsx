import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Navigation } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * DriverLocationOverlay
 *
 * Same pattern as passenger LocationAccessOverlay.
 * Shows once on first login — skipped if driverLocationGranted in localStorage.
 *
 * Props:
 *   isOpen              boolean
 *   onClose             () => void   — "Maybe later"
 *   onLocationResolved  ({ coords: {lat,lng} }) => void
 */
export function DriverLocationOverlay({ isOpen, onClose, onLocationResolved }) {
  const [status,   setStatus]   = useState("idle"); // idle | loading | error
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (isOpen) { setStatus("idle"); setErrorMsg(""); }
  }, [isOpen]);

  const handleAllow = () => {
    if (!navigator.geolocation) {
      setStatus("error");
      setErrorMsg("Geolocation is not supported by your browser.");
      return;
    }
    setStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        console.log("🚛 Driver GPS coords:", coords);
        try {
          localStorage.setItem("driverLocationGranted", "true");
          localStorage.setItem("driverLat", coords.lat);
          localStorage.setItem("driverLng", coords.lng);
        } catch {}
        setStatus("idle");
        onLocationResolved({ coords });
      },
      (err) => {
        const msgs = {
          1: "Location permission denied. Tap 'Maybe later' to continue.",
          2: "Location unavailable. Please try again.",
          3: "Request timed out. Please try again.",
        };
        setStatus("error");
        setErrorMsg(msgs[err.code] ?? "Could not get location.");
        console.warn("❌ Driver geolocation error:", err.code);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  };

  const isLoading = status === "loading";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-40"
            onClick={!isLoading ? onClose : undefined}
          />
          <motion.div
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-md rounded-t-3xl bg-white shadow-[0_-8px_40px_rgba(17,24,39,0.2)]"
          >
            <div className="relative px-6 pb-10 pt-5">
              <div className="flex justify-center mb-5">
                <div className="h-1.5 w-12 rounded-full bg-slate-200" />
              </div>
              {!isLoading && (
                <button type="button" onClick={onClose}
                  className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <div className="mb-6 flex justify-center">
                <div className="relative h-20 w-20 rounded-3xl bg-[#002A98]/10 flex items-center justify-center overflow-hidden">
                  <div className="absolute -left-3 -top-3 h-12 w-12 rounded-full bg-[#002A98]/10" />
                  <div className="absolute right-0 bottom-0 h-10 w-10 rounded-full bg-[#002A98]/15" />
                  <Navigation className="h-9 w-9 text-[#002A98] relative z-10" />
                </div>
              </div>
              <div className="text-center">
                <h2 className="text-xl font-bold text-slate-900 mb-2">Enable location</h2>
                <p className="text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
                  FindHaul needs your location to match you with nearby jobs and let customers track your delivery in real-time.
                </p>
              </div>
              <AnimatePresence>
                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                    className="mt-4 overflow-hidden rounded-xl bg-red-50 border border-red-100 px-4 py-3"
                  >
                    <p className="text-sm text-red-600 text-center">{errorMsg}</p>
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="mt-7 space-y-3">
                <button
                  onClick={handleAllow} disabled={isLoading}
                  className="w-full rounded-2xl py-4 text-base font-semibold bg-[#002A98] text-white disabled:opacity-60 transition flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <span className="inline-block h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                      Getting your location…
                    </>
                  ) : (
                    <>
                      <MapPin className="h-4 w-4" />
                      Allow location access
                    </>
                  )}
                </button>
                {!isLoading && (
                  <button type="button" onClick={onClose}
                    className="w-full rounded-2xl border border-slate-200 bg-white py-4 text-sm font-semibold text-slate-500 hover:bg-slate-50 transition"
                  >
                    Maybe later
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default DriverLocationOverlay;
