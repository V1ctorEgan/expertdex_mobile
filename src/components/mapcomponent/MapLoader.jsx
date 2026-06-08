import { motion } from "framer-motion";

/**
 * MapLoader
 *
 * Shown while Google Maps JS is being fetched.
 * Fills the entire container it sits in (absolute inset-0).
 * Shows a pulsing map pin + "Loading map…" text.
 */
export function MapLoader() {
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#f5f6f8]">

      {/* Animated map pin */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        className="mb-4"
      >
        <svg
          width="48"
          height="60"
          viewBox="0 0 40 48"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="20" cy="20" r="18" fill="#1a1a2e" stroke="white" strokeWidth="3" />
          <circle cx="20" cy="20" r="7"  fill="#00d4aa" />
          <polygon points="20,44 12,28 28,28" fill="#1a1a2e" />
        </svg>
      </motion.div>

      {/* Shadow that shrinks as pin rises */}
      <motion.div
        animate={{ scaleX: [1, 0.5, 1], opacity: [0.3, 0.1, 0.3] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        className="mb-6 h-2 w-8 rounded-full bg-slate-400"
      />

      <p className="text-sm font-medium text-slate-500 tracking-wide">
        Loading map…
      </p>
    </div>
  );
}

/**
 * MapError
 *
 * Shown if the Google Maps script fails to load (bad API key, no internet, etc.)
 */
export function MapError({ error }) {
  console.error("Google Maps failed to load:", error);
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#f5f6f8] px-8 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
        <svg className="h-7 w-7 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 9v2m0 4h.01M12 3a9 9 0 100 18A9 9 0 0012 3z" />
        </svg>
      </div>
      <p className="text-base font-semibold text-slate-800">Map failed to load</p>
      <p className="mt-1 text-sm text-slate-500">
        Check your internet connection and try again.
      </p>
    </div>
  );
}
