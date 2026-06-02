import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Navigation } from "lucide-react";
import { Button } from "../../../../components/common/Button.jsx";
import { useEffect, useState } from "react";

/**
 * LocationAccessOverlay
 *
 * Always shows on mount (the parent decides when to display it).
 * "Allow location access" → calls browser geolocation → reverse geocodes
 * → calls onLocationResolved({ coords, address }) with the result.
 *
 * Props:
 *   isOpen            boolean
 *   onClose           () => void          — called when user taps "Maybe later" or ✕
 *   onLocationResolved({ coords: {lat,lng}, address: string }) => void
 *                                         — called after successful GPS + geocode
 */
export function LocationAccessOverlay({ isOpen, onClose, onLocationResolved }) {
  const [status, setStatus] = useState("idle"); // "idle" | "loading" | "error"
  const [errorMsg, setErrorMsg] = useState("");

  // Reset state every time the overlay opens
  useEffect(() => {
    if (isOpen) {
      setStatus("idle");
      setErrorMsg("");
    }
  }, [isOpen]);

  

  const handleAllow = () => {
    if (!navigator.geolocation) {
      setStatus("error");
      setErrorMsg("Geolocation is not supported by your browser.");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        console.log("📍 GPS coordinates obtained:", coords);

        // Reverse geocode using Google Maps Geocoder
        if (window.google?.maps?.Geocoder) {
          const geocoder = new window.google.maps.Geocoder();
          geocoder.geocode({ location: coords }, (results, geocodeStatus) => {
            let address = "Current Location";

            if (geocodeStatus === "OK" && results && results[0]) {
              address = results[0].formatted_address;
            }

            console.log("📬 Reverse geocoded address:", address);
            console.log("✅ Full location data:", { coords, address });

            setStatus("idle");
            onLocationResolved({ coords, address });
          });
        } else {
          // Google Maps not ready yet — still pass the raw coords
          const address = `${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}`;
          console.log("⚠️ Google Maps Geocoder unavailable, using raw coords");
          console.log("✅ Full location data:", { coords, address });
          setStatus("idle");
          onLocationResolved({ coords, address });
        }
      },
      (error) => {
        const messages = {
          [error.PERMISSION_DENIED]:
            "Location permission was denied. Please allow access in your browser settings.",
          [error.POSITION_UNAVAILABLE]:
            "Location is currently unavailable. Please try again.",
          [error.TIMEOUT]:
            "Location request timed out. Please try again.",
        };
        const msg = messages[error.code] ?? "Unable to get location. Please try again.";
        console.warn("❌ Geolocation error:", error.code, msg);
        setStatus("error");
        setErrorMsg(msg);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  };

  const isLoading = status === "loading";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 z-40"
            onClick={onClose}
          />

          {/* Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-md rounded-t-3xl bg-white shadow-[0_-8px_40px_rgba(17,24,39,0.18)]"
          >
            <div className="relative p-6 pt-5">
              {/* Close button */}
              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Handle pill */}
              <div className="flex justify-center mb-5">
                <div className="h-1.5 w-12 rounded-full bg-slate-200" />
              </div>

              {/* Icon */}
              <div className="mb-6 flex justify-center">
                <div className="relative h-20 w-20 rounded-3xl bg-[#002A98]/10 flex items-center justify-center">
                  <div className="absolute -left-3 -top-3 h-12 w-12 rounded-full bg-[#002A98]/10" />
                  <div className="absolute right-1 top-5 h-8 w-8 rounded-full bg-[#002A98]/15" />
                  <Navigation className="h-9 w-9 text-[#002A98] relative z-10" />
                </div>
              </div>

              {/* Copy */}
              <div className="text-center mb-2">
                <h2 className="text-xl font-bold text-slate-900 mb-1">
                  Allow location access
                </h2>
                <p className="text-sm text-slate-500 leading-relaxed">
                  We need your location to find nearby vehicles and set your pickup point
                  automatically.
                </p>
              </div>

              {/* Error */}
              <AnimatePresence>
                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 rounded-xl bg-red-50 border border-red-100 px-4 py-3"
                  >
                    <p className="text-sm text-red-600">{errorMsg}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Actions */}
              <div className="mt-6 space-y-3">
                <Button
                  onClick={handleAllow}
                  disabled={isLoading}
                  className="w-full rounded-2xl py-3.5 text-base font-semibold flex items-center justify-center gap-2"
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
                </Button>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 text-center text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
                >
                  Maybe later
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default LocationAccessOverlay;
