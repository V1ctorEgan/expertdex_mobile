import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { Button } from "../../components/common/Button.jsx";
import { Input } from "../../components/common/Input.jsx";

const recentLocations = Array.from({ length: 5 }, (_, index) => ({
  id: index,
  title: "Market square shop",
  subtitle: "Choba, Rivers State",
}));

export function WhereToOverlay({ isOpen, onClose, onRequestTransport }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 z-40"
            onClick={onClose}
          />

          {/* Bottom Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-50 max-h-[80vh] overflow-y-auto rounded-t-3xl bg-white shadow-[0_24px_60px_-30px_rgba(17,24,39,0.18)]"
          >
            <div className="p-6">
              {/* Header */}
              <h1 className="mb-6 text-2xl font-bold text-gray-900">
                Where to?
              </h1>

              {/* Search Input */}
              <div className="mb-6">
                <Input
                  label="Dropoff location"
                  placeholder="Enter destination"
                  leftIcon={Search}
                  className="mb-0"
                />
              </div>

              {/* Recent Locations */}
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
                  Recent destinations
                </p>

                {recentLocations.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="w-full rounded-3xl border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:bg-gray-50"
                  >
                    <p className="text-sm font-semibold text-gray-900">{item.title}</p>
                    <p className="mt-1 text-xs text-gray-600">{item.subtitle}</p>
                  </button>
                ))}
              </div>

              {/* Request Transport Button */}
              <div className="mt-8">
                <Button onClick={onRequestTransport} className="w-full">
                  Request Transport
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
