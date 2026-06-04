import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Navigation } from "lucide-react";
import { Button } from "../../../../components/common/Button.jsx";
import { useEffect, useState } from "react";

/**
 * LocationAccessOverlay
 *
 * Props:
 *   isOpen              boolean
 *   onClose             () => void
 *   onLocationResolved  ({ coords: {lat, lng}, address: string }) => void
 *
 * What it does:
 *   1. User taps "Allow location access"
 *   2. navigator.geolocation.getCurrentPosition → gets {lat, lng}
 *   3. console.log the raw lat/lng
 *   4. Google Geocoder reverse-geocodes → walks address_components to find
 *      the best human name (e.g. "Choba", "Aluu", "Trans Amadi")
 *   5. Calls onLocationResolved({ coords, address }) so DashboardHome can:
 *      - Set the pickup input to the place name
 *      - Set the map marker to the coords
 *      - Store both in localStorage
 */
export function LocationAccessOverlay({ isOpen, onClose, onLocationResolved }) {
  const [status,   setStatus]   = useState("idle"); // "idle" | "loading" | "error"
  const [errorMsg, setErrorMsg] = useState("");
  

  useEffect(() => {
    if (isOpen) { setStatus("idle"); setErrorMsg(""); }
  }, [isOpen]);

  // ── Extract best human-readable name from geocode address_components ──────
  // This is what makes "Choba" appear instead of "4.90553, 6.92377"
  const extractPlaceName = (results) => {
    if (!results?.length) return null;
    const first = results[0];

    // Walk in priority order — we want the most local recognisable name
    const priority = [
      "sublocality_level_1",   // e.g. "Choba", "Aluu", "Trans Amadi"
      "sublocality",            // broader sublocality fallback
      "neighborhood",           // residential neighbourhoods
      "locality",               // city/town e.g. "Port Harcourt"
      "administrative_area_level_2", // LGA e.g. "Obio-Akpor"
    ];

    for (const type of priority) {
      const component = first.address_components?.find((c) => c.types.includes(type));
      if (component?.long_name) return component.long_name;
    }

    // Last resort — full formatted address (still readable)
    return first.formatted_address ?? null;
  };

  const handleAllow = () => {
    if (!navigator.geolocation) {
      setStatus("error");
      setErrorMsg("Geolocation is not supported by your browser.");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    navigator.geolocation.getCurrentPosition(
     async (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };



        // ✅ Always log the raw numbers
        console.log("📍 GPS coords:", { lat: coords.lat, lng: coords.lng });

        const finish = (address) => {
          console.log("📬 Place name resolved:", address);
          setStatus("idle");
          // Hand both up to DashboardHome — it handles storage + state
          onLocationResolved({ coords, address });
        };

        if (window.google?.maps?.Geocoder) {
          const geocoder = new window.google.maps.Geocoder();
          geocoder.geocode({ location: coords }, (results, geocodeStatus) => {
            if (geocodeStatus === "OK" && results?.length > 0) {
              const name = extractPlaceName(results);
              finish(name ?? results[0].formatted_address);
            } else {
              // Geocoder failed or returned nothing — use coords as label
              console.warn("⚠️ Geocoder status:", geocodeStatus);
              finish(`${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}`);
            }
          });
        } else {
          // Google Maps API not yet available (rare with LoadScript at root)
          console.warn("⚠️ Google Geocoder not ready");
          finish(`${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}`);
        }
      },
      (geoError) => {
        const messages = {
          1: "Location permission denied. Tap 'Maybe later' to enter it manually.",
          2: "Your location is currently unavailable. Please try again.",
          3: "Location request timed out. Please try again.",
        };
        const msg = messages[geoError.code] ?? "Could not get location. Please try again.";
        console.warn("❌ Geolocation error:", geoError.code, msg);
        setStatus("error");
        setErrorMsg(msg);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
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
            className="fixed inset-0 bg-black/40 z-40"
            onClick={!isLoading ? onClose : undefined}
          />

          {/* Bottom sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-md rounded-t-3xl bg-white shadow-[0_-8px_40px_rgba(17,24,39,0.2)]"
          >
            <div className="relative px-6 pb-10 pt-5">

              {/* Handle */}
              <div className="flex justify-center mb-5">
                <div className="h-1.5 w-12 rounded-full bg-slate-200" />
              </div>

              {/* Close — hidden while loading so user can't dismiss mid-fetch */}
              {!isLoading && (
                <button
                  type="button"
                  onClick={onClose}
                  className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              )}

              {/* Icon */}
              <div className="mb-6 flex justify-center">
                <div className="relative h-20 w-20 rounded-3xl bg-[#002A98]/10 flex items-center justify-center overflow-hidden">
                  <div className="absolute -left-3 -top-3 h-12 w-12 rounded-full bg-[#002A98]/10" />
                  <div className="absolute right-0 bottom-0 h-10 w-10 rounded-full bg-[#002A98]/15" />
                  <Navigation className="h-9 w-9 text-[#002A98] relative z-10" />
                </div>
              </div>

              {/* Copy */}
              <div className="text-center">
                <h2 className="text-xl font-bold text-slate-900 mb-2">
                  Turn on location
                </h2>
                <p className="text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
                  Allow location access so we can set your pickup point automatically
                  and find nearby vehicles.
                </p>
              </div>

              {/* Error */}
              <AnimatePresence>
                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 overflow-hidden rounded-xl bg-red-50 border border-red-100 px-4 py-3"
                  >
                    <p className="text-sm text-red-600 text-center">{errorMsg}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Buttons */}
              <div className="mt-7 space-y-3">
                <Button
                  onClick={handleAllow}
                  disabled={isLoading}
                  className="w-full rounded-2xl py-4 text-base font-semibold"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="inline-block h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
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
                    className="w-full rounded-2xl border border-slate-200 bg-white py-4 text-sm font-semibold text-slate-500 hover:bg-slate-50 transition"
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
