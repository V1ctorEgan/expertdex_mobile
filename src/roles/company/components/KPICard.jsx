export function KPICard({ title, value, icon: Icon, onClick, className = "" }) {
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)] ring-1 ring-[var(--color-border)] transition-all ${onClick ? "cursor-pointer hover:shadow-lg hover:ring-[var(--color-primary)]" : ""} ${className}`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-[var(--color-text-secondary)]">
            {title}
          </p>
          <p className="mt-2 text-3xl font-bold text-[var(--color-text-primary)]">
            {value}
          </p>
        </div>
        {Icon && (
          <div className="rounded-full bg-[var(--color-primary)]/10 p-3">
            <Icon className="h-6 w-6 text-[var(--color-primary)]" />
          </div>
        )}
      </div>
    </div>
  );
}
