/**
 * DriverDashboardLayout
 *
 * Identical strategy to MainDashboardLayout (passenger side):
 * - fixed inset-0 overflow-hidden → map can NEVER scroll
 * - children use absolute inset-0 for the map
 * - overlays float above with z-index
 */
export function DriverDashboardLayout({ children }) {
  return (
    <div className="fixed inset-0 overflow-hidden bg-slate-100">
      <div className="relative mx-auto h-full w-full max-w-md overflow-hidden shadow-[0_0_0_1px_rgba(13,71,161,0.06),0_24px_48px_-24px_rgba(13,71,161,0.18)]">
        {children}
      </div>
    </div>
  );
}
