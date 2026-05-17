import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "../../../../components/common/Button.jsx";

export function LocationAccessOverlay({ isOpen, onClose, onAllow, isLoading, error }) {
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
            className="fixed inset-x-0 bottom-0 z-50 rounded-t-3xl bg-white shadow-[0_24px_60px_-30px_rgba(17,24,39,0.18)]"
          >
            <div className="p-6">
              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-6 flex justify-center">
                <div className="relative h-20 w-20 overflow-hidden rounded-3xl bg-[#002A98]/10">
                  <div className="absolute -left-4 -top-4 h-14 w-14 rounded-full bg-[#002A98]/20" />
                  <div className="absolute right-2 top-6 h-10 w-10 rounded-full bg-[#002A98]/30" />
                  <div className="absolute bottom-3 right-3 h-3 w-10 rounded-full bg-[#002A98]" />
                </div>
              </div>

              <div className="text-center">
                <h2 className="mb-2 text-xl font-bold text-slate-900">Allow location access</h2>
                <p className="text-sm text-slate-600">We need your location to find nearby vehicles.</p>
                {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
              </div>

              <div className="mt-8 space-y-3">
                <Button onClick={onAllow} className="w-full" disabled={isLoading}>
                  {isLoading ? "Locating…" : "Allow location access"}
                </Button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full rounded-2xl border border-slate-300 bg-white py-3 text-center font-semibold text-slate-700 hover:bg-slate-50"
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
