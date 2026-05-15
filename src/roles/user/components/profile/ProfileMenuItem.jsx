export function ProfileMenuItem({ label, description, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full flex-col items-start gap-1 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-[#002A98] hover:bg-slate-50"
    >
      <span className="text-sm font-semibold text-[#002A98]">{label}</span>
      {description && <span className="text-sm text-slate-500">{description}</span>}
    </button>
  );
}
