import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { Button } from "../../components/common/Button.jsx";
import { Input } from "../../components/common/Input.jsx";

const recentLocations = Array.from({ length: 5 }, (_, index) => ({
  id: index,
  title: "Market square shop",
  subtitle: "Choba, Rivers State",
}));

export function WhereToOverlay({
  isOpen,
  onClose,
  onRequestTransport,
  pickup,
  dropoff,
  onPickupChange,
  onDropoffChange,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 z-40 "
            onClick={onClose}
          />

          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-50 max-h-[80vh] overflow-y-auto rounded-t-3xl bg-white shadow-[0_24px_60px_-30px_rgba(17,24,39,0.18)]"
          >
            <div className="p-6">
              <h1 className="mb-6  text-2xl font-bold text-slate-900">Where to?</h1>

              <div className="space-y-4">
                <Input
                  label="Pickup location"
                  value={pickup}
                  onChange={(event) => onPickupChange(event.target.value)}
                  placeholder="Current Location"
                />
                <Input
                  label="Dropoff location"
                  value={dropoff}
                  onChange={(event) => onDropoffChange(event.target.value)}
                  placeholder="Enter destination"
                  leftIcon={Search}
                />
              </div>

              <div className="mt-8">
                <Button onClick={onRequestTransport} className="w-full">
                  Request Transport
                </Button>
              </div>

              <div className="mt-6 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Recent destinations
                </p>
                {recentLocations.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="w-full rounded-3xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:bg-slate-50"
                  >
                    <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-1 text-xs text-slate-600">{item.subtitle}</p>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
