import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { Button } from "../../../../components/common/Button.jsx";
import { Input } from "../../../../components/common/Input.jsx";
import SearchSuggestionList from "./SearchSuggestionList.jsx";
import RecentLocationCard from "./RecentLocationCard.jsx";
import { useState, useEffect } from "react";

const dummySuggestions = [
  "Market Square Shop, Choba",
  "Eneka Flyover",
  "Oil Mill Junction",
  "Rumuokoro",
  "GRA Phase 2",
  "Trans Amadi",
  "Ada George",
  "Port Harcourt Mall",
];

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
  const [suggestions, setSuggestions] = useState([]);
  const [recent, setRecent] = useState([]);
  const [activeInput, setActiveInput] = useState("dropoff");

  useEffect(() => {
    const stored = localStorage.getItem("recentLocations") || localStorage.getItem("findhaul:recent-places");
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

  const handleInput = (field, value) => {
    setActiveInput(field);
    if (!value) {
      setSuggestions([]);
      return;
    }

    const matches = dummySuggestions.filter((d) => d.toLowerCase().includes(value.toLowerCase()));
    setSuggestions(matches);
  };

  const handleSelectSuggestion = (val) => {
    if (activeInput === "pickup") {
      onPickupChange(val);
    } else {
      onDropoffChange(val);
    }
    setSuggestions([]);
  };

  const handleRecentClick = (place) => {
    if (activeInput === "pickup") {
      onPickupChange(place);
    } else {
      onDropoffChange(place);
    }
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
                <Input
                  label="Pickup location"
                  value={pickup}
                  onChange={(e) => handleInput("pickup", e.target.value)}
                  onFocus={() => setActiveInput("pickup")}
                  placeholder="Current Location"
                />
                <Input
                  label="Dropoff location"
                  value={dropoff}
                  onChange={(e) => handleInput("dropoff", e.target.value)}
                  onFocus={() => setActiveInput("dropoff")}
                  placeholder="Enter destination"
                  leftIcon={Search}
                />
              </div>

              <div className="mt-8">
                <Button
                  onClick={() => {
                    const placeOrder = [pickup, dropoff].filter(Boolean);
                    const storeRecent = [dropoff, ...recent].filter((value, index, self) => value && self.indexOf(value) === index).slice(0, 5);
                    localStorage.setItem("recentLocations", JSON.stringify(storeRecent));
                    localStorage.setItem("pickupLocation", pickup);
                    localStorage.setItem("dropoffLocation", dropoff);
                    localStorage.setItem("hasSeenLocationOverlay", "true");
                    onRequestTransport();
                  }}
                  className="w-full"
                >
                  Request Transport
                </Button>
              </div>

              <div className="mt-6 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Recent destinations</p>
                {suggestions.length > 0 ? (
                  <SearchSuggestionList suggestions={suggestions} onSelect={handleSelectSuggestion} />
                ) : (
                  recent.map((r, i) => (
                    <RecentLocationCard key={i} name={r} onClick={() => handleRecentClick(r)} />
                  ))
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default WhereToOverlay;
