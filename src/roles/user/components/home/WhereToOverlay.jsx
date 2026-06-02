import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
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

const NAV_HEIGHT = 74;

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

  // Half of available screen height by default
  const getHalfHeight = () => {
    const available = window.innerHeight - NAV_HEIGHT - 40;
    return Math.round(available * 0.60); // ~52% so inputs are comfortably visible
  };

  const getMaxHeight = () => Math.max(window.innerHeight - NAV_HEIGHT - 40, 520);
  const collapsedH = 38;

  const [sheetHeight, setSheetHeight] = useState(() => getHalfHeight());
  const [sheetState, setSheetState] = useState("half"); // "collapsed" | "half" | "expanded"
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

  useEffect(() => {
    const stored = getRecent();
    setRecent(stored.length ? stored : ["Choba", "Eneka", "Market Square", "GRA"]);
  }, []);

  useEffect(() => setPickupQuery(pickup), [pickup]);
  useEffect(() => setDropoffQuery(dropoff), [dropoff]);

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const activeQuery = activeInput === "pickup" ? pickupQuery : dropoffQuery;
  const suggestions = activeQuery.trim()
    ? filterPlaces(activeQuery)
    : recent.map((place, index) => ({
        id: `recent-${index}`,
        name: place,
        address: "Recent location",
      }));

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
    // Fast flick down → collapse
    if (vy > 400) {
      nextState = "collapsed";
    }
    // Fast flick up → expand
    else if (vy < -400) {
      nextState = "expanded";
    }
    // Snap to nearest threshold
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

  const handleHandleTap = () => {
    // Tap the handle: cycle collapsed → half → expanded → half
    if (sheetState === "collapsed") {
      setSheetState("half");
      setSheetHeight(halfRef.current);
    } else if (sheetState === "half") {
      setSheetState("expanded");
      setSheetHeight(maxRef.current);
    } else {
      setSheetState("half");
      setSheetHeight(halfRef.current);
    }
  };

  const contentVisible = sheetHeight > collapsedH + 20;

  return (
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
              className="relative z-10 cursor-grab px-5 pt-4 pb-2 flex-shrink-0"
            >
              <div className="flex items-center justify-center">
                <div className="h-1.5 w-14 rounded-full bg-slate-300" />
              </div>
            </motion.div>

            {/* Content */}
            <div
              className={`flex-1 min-h-0 overflow-y-auto transition-opacity duration-150 ${
                contentVisible
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              <div className="px-5 pb-2">
                <div className="mb-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
                    Where to
                  </p>
                  <h2 className="text-2xl font-bold text-slate-900">Get moving</h2>
                </div>
              </div>

              <div className="space-y-3 px-5 pb-4">
                {/* Pickup */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-sm">
                  <label className="mb-2 block text-xs font-semibold text-slate-700">
                    Pickup location
                  </label>
                  <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5">
                    <Search className="h-4 w-4 text-[#002A98] flex-shrink-0" />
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

                {/* Dropoff */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-sm">
                  <label className="mb-2 block text-xs font-semibold text-slate-700">
                    Drop-off location
                  </label>
                  <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5">
                    <Search className="h-4 w-4 text-[#002A98] flex-shrink-0" />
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

                {/* Suggestions */}
                <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
                  <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
                    {activeQuery.trim() ? "Suggestions" : "Recent locations"}
                  </p>
                  <div className="space-y-1">
                    {suggestions.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelect(item)}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-50 active:bg-slate-100"
                      >
                        <div>
                          <div className="text-sm font-semibold text-slate-900">
                            {item.name}
                          </div>
                          <div className="mt-0.5 text-xs text-slate-500">{item.address}</div>
                        </div>
                        <span className="text-xs font-semibold text-[#002A98]">Select</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* CTA — always visible when content is visible */}
            <div
              className={`px-5 pb-5 pt-2 flex-shrink-0 transition-opacity duration-150 ${
                contentVisible ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <Button
                onClick={handleRequestTransport}
                className="w-full rounded-2xl py-3.5 text-base font-semibold"
              >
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
