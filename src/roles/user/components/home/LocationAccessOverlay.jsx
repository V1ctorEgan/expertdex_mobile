import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Navigation } from "lucide-react";
import { Button } from "../../../../components/common/Button.jsx";
import { useEffect, useState } from "react";
import { resolveCurrentPlace } from "../../services/location/geolocationService.js";

/**
 * LocationAccessOverlay
 *
 * Props:
 *   isOpen              boolean
 *   onClose             () => void
 *   onLocationResolved  ({ coords: {lat, lng}, address: string }) => void
 */
export function LocationAccessOverlay({ isOpen, onClose, onLocationResolved }) {
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (isOpen) {
      setStatus("idle");
      setErrorMsg("");
    }
  }, [isOpen]);

  const handleAllow = async () => {
    if (!navigator.geolocation) {
      setStatus("error");
      setErrorMsg("Geolocation is not supported by your browser.");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const { coords, address } = await resolveCurrentPlace();
      console.log("📍 GPS coords:", coords);
      console.log("📬 Place name resolved:", address);
      setStatus("idle");
      onLocationResolved({ coords, address });
    } catch (geoError) {
      const messages = {
        1: "Location permission denied. Tap 'Maybe later' to enter it manually.",
        2: "Your location is currently unavailable. Please try again.",
        3: "Location request timed out. Please try again.",
      };
      const msg =
        messages[geoError?.code] ??
        geoError?.message ??
        "Could not get location. Please try again.";
      console.warn("❌ Geolocation error:", geoError?.code, msg);
      setStatus("error");
      setErrorMsg(msg);
    }
  };

  const isLoading = status === "loading";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/40"
            onClick={!isLoading ? onClose : undefined}
          />

          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-md rounded-t-3xl bg-white shadow-[0_-8px_40px_rgba(17,24,39,0.2)]"
          >
            <div className="relative px-6 pb-10 pt-5">
              <div className="mb-5 flex justify-center">
                <div className="h-1.5 w-12 rounded-full bg-[#E5E7EB]" />
              </div>

              {!isLoading && (
                <button
                  type="button"
                  onClick={onClose}
                  className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F8FA] text-[#6B7280] transition hover:bg-[#E5E7EB]"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              )}

              <div className="mb-6 flex justify-center">
                <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-3xl bg-[#002A98]/10">
                  <div className="absolute -left-3 -top-3 h-12 w-12 rounded-full bg-[#002A98]/10" />
                  <div className="absolute bottom-0 right-0 h-10 w-10 rounded-full bg-[#002A98]/15" />
                  <Navigation className="relative z-10 h-9 w-9 text-[#002A98]" />
                </div>
              </div>

              <div className="text-center">
                <h2 className="mb-2 text-xl font-bold text-[#111827]">Turn on location</h2>
                <p className="mx-auto max-w-xs text-sm leading-relaxed text-[#6B7280]">
                  Allow location access so we can set your pickup point automatically and find
                  nearby vehicles.
                </p>
              </div>

              <AnimatePresence>
                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 overflow-hidden rounded-xl border border-red-100 bg-red-50 px-4 py-3"
                  >
                    <p className="text-center text-sm text-red-600">{errorMsg}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-7 space-y-3">
                <Button
                  onClick={handleAllow}
                  disabled={isLoading}
                  className="w-full rounded-2xl py-4 text-base font-semibold"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Getting your location…
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Allow location access
                    </span>
                  )}
                </Button>

                {!isLoading && (
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full rounded-2xl border border-[#E5E7EB] bg-white py-4 text-sm font-semibold text-[#6B7280] transition hover:bg-[#F7F8FA]"
                  >
                    Maybe later — I'll enter it manually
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

export default LocationAccessOverlay;
