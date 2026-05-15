export function DeliveryCard({ children, onClick, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-[#002A98]/40 hover:bg-slate-50 ${className}`}
    >
      {children}
      <span className="text-slate-400">›</span>
    </button>
  );
}
