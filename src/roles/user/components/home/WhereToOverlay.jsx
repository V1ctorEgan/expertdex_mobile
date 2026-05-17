import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { Button } from "../../../../components/common/Button.jsx";
import { Autocomplete } from "@react-google-maps/api";
import RecentLocationCard from "./RecentLocationCard.jsx";
import { useState, useEffect, useRef } from "react";

const recentDefaults = ["Choba", "Eneka", "Market Square", "GRA"];

export function WhereToOverlay({
  isOpen,
  onClose,
  onRequestTransport,
  pickup,
  dropoff,
  onPickupChange,
  onDropoffChange,
}) {
  const [recent, setRecent] = useState([]);
  const [activeInput, setActiveInput] = useState("dropoff");

  const pickupAutocompleteRef = useRef(null);
  const dropoffAutocompleteRef = useRef(null);

  useEffect(() => {
    const stored =
      localStorage.getItem("recentLocations") ||
      localStorage.getItem("findhaul:recent-places");
    if (stored) {
      try {
        setRecent(JSON.parse(stored));
      } catch {
        setRecent(recentDefaults);
      }
    } else {
      setRecent(recentDefaults);
    }
  }, []);

  const onPickupPlaceChanged = () => {
    const place = pickupAutocompleteRef.current?.getPlace();
    if (!place?.geometry) return;
    const address = place.formatted_address || place.name;
    onPickupChange(address);

    // Save coords for the map
    const location = {
      lat: place.geometry.location.lat(),
      lng: place.geometry.location.lng(),
    };
    localStorage.setItem("findhaul:user-coords", JSON.stringify(location));
    localStorage.setItem("findhaul:pickup-location", address);
  };

  const onDropoffPlaceChanged = () => {
    const place = dropoffAutocompleteRef.current?.getPlace();
    if (!place?.geometry) return;
    const address = place.formatted_address || place.name;
    onDropoffChange(address);

    const location = {
      lat: place.geometry.location.lat(),
      lng: place.geometry.location.lng(),
    };
    localStorage.setItem("findhaul:dropoff-coords", JSON.stringify(location));
    localStorage.setItem("findhaul:dropoff-location", address);
  };

  const handleRecentClick = (place) => {
    if (activeInput === "pickup") {
      onPickupChange(place);
    } else {
      onDropoffChange(place);
    }
  };

  const handleRequestTransport = () => {
    const storeRecent = [dropoff, ...recent]
      .filter((v, i, self) => v && self.indexOf(v) === i)
      .slice(0, 5);
    localStorage.setItem("recentLocations", JSON.stringify(storeRecent));
    localStorage.setItem("pickupLocation", pickup);
    localStorage.setItem("dropoffLocation", dropoff);
    localStorage.setItem("hasSeenLocationOverlay", "true");
    onRequestTransport();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 z-40"
            onClick={onClose}
          />

          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-50 max-h-[60vh] overflow-y-auto rounded-t-3xl bg-white shadow-[0_24px_60px_-30px_rgba(17,24,39,0.18)]"
          >
            <div className="p-6">
              <h1 className="mb-6 text-2xl font-bold text-slate-900">Where to?</h1>

              <div className="space-y-4">
                {/* ✅ Pickup with Places Autocomplete */}
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-slate-700">Pickup location</label>
                  <Autocomplete
                    onLoad={(ref) => (pickupAutocompleteRef.current = ref)}
                    onPlaceChanged={onPickupPlaceChanged}
                    options={{ componentRestrictions: { country: "ng" } }}
                  >
                    <input
                      type="text"
                      value={pickup}
                      onChange={(e) => onPickupChange(e.target.value)}
                      onFocus={() => setActiveInput("pickup")}
                      placeholder="Current Location"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-100 transition"
                    />
                  </Autocomplete>
                </div>

                {/* ✅ Dropoff with Places Autocomplete */}
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-slate-700">Dropoff location</label>
                  <Autocomplete
                    onLoad={(ref) => (dropoffAutocompleteRef.current = ref)}
                    onPlaceChanged={onDropoffPlaceChanged}
                    options={{ componentRestrictions: { country: "ng" } }}
                  >
                    <input
                      type="text"
                      value={dropoff}
                      onChange={(e) => onDropoffChange(e.target.value)}
                      onFocus={() => setActiveInput("dropoff")}
                      placeholder="Enter destination"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-100 transition"
                    />
                  </Autocomplete>
                </div>
              </div>

              <div className="mt-8">
                <Button onClick={handleRequestTransport} className="w-full">
                  Request Transport
                </Button>
              </div>

              {/* Recent destinations */}
              <div className="mt-6 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Recent destinations
                </p>
                {recent.map((r, i) => (
                  <RecentLocationCard key={i} name={r} onClick={() => handleRecentClick(r)} />
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default WhereToOverlay;