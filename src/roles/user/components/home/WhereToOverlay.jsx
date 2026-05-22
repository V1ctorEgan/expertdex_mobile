import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronUp } from "lucide-react";
import { Button } from "../../../../components/common/Button.jsx";
import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { filterPlaces } from "../../services/location/mockPlaces.js";
import {
  getRecent,
  saveRecent,
  savePickup,
  saveDropoff,
  saveCoords,
  saveDropoffCoords,
  setHasSeenLocationOverlay,
} from "../../services/location/locationStorage.js";

const NAV_HEIGHT = 86; // keep bottom nav visible

export function WhereToOverlay({
  isOpen,
  onRequestTransport,
  pickup,
  dropoff,
  onPickupChange,
  onDropoffChange,
  onPickupSelect,
  onDropoffSelect,
  onClose,
}) {
  const [recent, setRecent] = useState([]);
  const [activeInput, setActiveInput] = useState("pickup");
  const [pickupQuery, setPickupQuery] = useState(pickup);
  const [dropoffQuery, setDropoffQuery] = useState(dropoff);

  const collapsedH = 38; // only handle visible when collapsed
  const expandedMaxRef = useRef(0);

  const [sheetState, setSheetState] = useState("expanded");
  const [sheetHeight, setSheetHeight] = useState(collapsedH);
  const startHeightRef = useRef(collapsedH);

  useLayoutEffect(() => {
    const compute = () => {
      const max = Math.max(window.innerHeight - NAV_HEIGHT - 40, 520);
      expandedMaxRef.current = max;
      setSheetHeight(sheetState === "collapsed" ? collapsedH : max);
    };

    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, [sheetState]);

  useEffect(() => {
    const stored = getRecent();
    setRecent(stored.length ? stored : ["Choba", "Eneka", "Market Square", "GRA"]);
  }, []);

  useEffect(() => setPickupQuery(pickup), [pickup]);
  useEffect(() => setDropoffQuery(dropoff), [dropoff]);

  const activeQuery = activeInput === "pickup" ? pickupQuery : dropoffQuery;
  const suggestions = activeQuery.trim()
    ? filterPlaces(activeQuery)
    : recent.map((place, index) => ({ id: `recent-${index}`, name: place, address: "Recent location" }));

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const handleSelect = (item) => {
    if (activeInput === "pickup") {
      onPickupChange(item.name);
      setPickupQuery(item.name);
      savePickup(item.name);
      if (item.lat && item.lng) saveCoords({ lat: item.lat, lng: item.lng });
      onPickupSelect?.(item);
    } else {
      onDropoffChange(item.name);
      setDropoffQuery(item.name);
      saveDropoff(item.name);
      if (item.lat && item.lng) saveDropoffCoords({ lat: item.lat, lng: item.lng });
      onDropoffSelect?.(item);
    }
  };

  const handleRequestTransport = () => {
    const storeRecent = [dropoff, ...recent]
      .filter((value, index, self) => value && self.indexOf(value) === index)
      .slice(0, 5);
    saveRecent(storeRecent);
    savePickup(pickup);
    saveDropoff(dropoff);
    setHasSeenLocationOverlay();
    console.log("Request transport", { pickup, dropoff });
    onRequestTransport();
  };

  const handleInputChange = (field, value) => {
    const cleanValue = value.replace(/[^0-9A-Za-z\s.,-]/g, "");
    if (field === "pickup") {
      setPickupQuery(cleanValue);
      onPickupChange(cleanValue);
    } else {
      setDropoffQuery(cleanValue);
      onDropoffChange(cleanValue);
    }
  };

  const handleToggleExpand = () => {
    if (sheetState === "collapsed") {
      setSheetState("expanded");
      setSheetHeight(expandedMaxRef.current || 520);
    }
  };

  const onHandleDragStart = () => {
    startHeightRef.current = sheetHeight;
  };

  const onHandleDrag = (_event, info) => {
    const deltaY = info.offset.y; // positive when dragging down
    const next = clamp(startHeightRef.current - deltaY, collapsedH, expandedMaxRef.current || 700);
    setSheetHeight(next);
  };

  const onHandleDragEnd = (_event, info) => {
    const next = clamp(startHeightRef.current - info.offset.y, collapsedH, expandedMaxRef.current || 700);
    const middle = collapsedH + (expandedMaxRef.current - collapsedH) * 0.45;
    const nextState = info.velocity.y > 200 || next < middle ? "collapsed" : "expanded";
    setSheetState(nextState);
    setSheetHeight(nextState === "collapsed" ? collapsedH : expandedMaxRef.current || 700);
  };

  const contentVisible = sheetHeight > collapsedH + 20;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: sheetState === "collapsed" ? collapsedH : expandedMaxRef.current || 520 }}
          animate={{ height: sheetHeight }}
          exit={{ height: collapsedH }}
          transition={{ type: "spring", damping: 26, stiffness: 240 }}
          className="fixed inset-x-0 z-50 mx-auto max-w-md overflow-hidden rounded-t-3xl bg-white shadow-[0_24px_60px_-30px_rgba(17,24,39,0.18)]"
          style={{ bottom: `${NAV_HEIGHT}px` }}
        >
          <div className="flex h-full flex-col">
            <motion.div
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0}
              dragMomentum={false}
              onTap={handleToggleExpand}
              onDragStart={onHandleDragStart}
              onDrag={onHandleDrag}
              onDragEnd={onHandleDragEnd}
              className="relative z-10 cursor-grab px-5 pt-4"
            >
              <div className="mb-3 flex items-center justify-center">
                <div className="h-1.5 w-14 rounded-full bg-slate-300" />
              </div>
            </motion.div>
            <div className="flex-1 min-h-0 overflow-hidden transition-all duration-200">
              <div className={`h-full ${contentVisible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"} transition-opacity duration-200`}>
                <div className="px-5 pb-3">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.32em] text-slate-500">Where to</p>
                      <h2 className="text-2xl font-bold text-slate-900">Get moving</h2>
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700">
                      <ChevronUp className="h-4 w-4 text-slate-500" />
                      Drag
                    </div>
                  </div>
                </div>
                <div className="space-y-4 px-5 pb-6">
                  <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
                    <label className="mb-2 block text-sm font-semibold text-slate-800">Pickup location</label>
                    <div className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-white px-4 py-3">
                      <Search className="h-5 w-5 text-[#002A98]" />
                      <input
                        type="text"
                        value={pickupQuery}
                        onChange={(e) => handleInputChange("pickup", e.target.value)}
                        onFocus={() => setActiveInput("pickup")}
                        placeholder="Current location"
                        className="w-full border-0 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
                    <label className="mb-2 block text-sm font-semibold text-slate-800">Dropoff location</label>
                    <div className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-white px-4 py-3">
                      <Search className="h-5 w-5 text-[#002A98]" />
                      <input
                        type="text"
                        value={dropoffQuery}
                        onChange={(e) => handleInputChange("dropoff", e.target.value)}
                        onFocus={() => setActiveInput("dropoff")}
                        placeholder="Where are you heading?"
                        className="w-full border-0 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div className="rounded-3xl border border-slate-200 bg-white p-2 shadow-sm">
                    <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
                      {activeQuery.trim() ? "Suggestions" : "Recent locations"}
                    </p>
                    <div className="space-y-2">
                      {suggestions.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelect(item)}
                          className="flex w-full items-center justify-between rounded-3xl px-4 py-3 text-left transition hover:bg-slate-50"
                        >
                          <div>
                            <div className="text-sm font-semibold text-slate-900">{item.name}</div>
                            <div className="mt-1 text-xs text-slate-500">{item.address}</div>
                          </div>
                          <span className="text-xs font-semibold text-[#002A98]">Select</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pb-6 px-5">
              <Button onClick={handleRequestTransport} className="w-full rounded-3xl py-4 text-base font-semibold">
                Request Transport
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default WhereToOverlay;
