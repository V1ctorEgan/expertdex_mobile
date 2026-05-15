export function ProfileHeader({ name, subtitle, onEdit, className = "" }) {
  return (
    <section className={`rounded-2xl border border-slate-200 bg-white p-5 ${className}`}>
      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-slate-100 text-3xl font-bold text-slate-500">
        {name ? name.charAt(0) : "U"}
      </div>
      <div className="mt-4 flex items-center justify-center gap-2">
        <h2 className="text-lg font-bold text-[#002A98]">{name}</h2>
        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-600 transition hover:bg-slate-200"
            aria-label="Edit profile"
          >
            ✎
          </button>
        )}
      </div>
      {subtitle && <p className="mt-2 text-center text-sm text-slate-500">{subtitle}</p>}
    </section>
  );
}
