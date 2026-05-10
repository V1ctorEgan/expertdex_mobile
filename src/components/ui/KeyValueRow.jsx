export function KeyValueRow({ label, value, emphasize }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2 text-sm">
      <span className="font-medium text-[var(--color-text-secondary)]">
        {label}
      </span>
      <span
        className={`text-right font-semibold text-[var(--color-text-primary)] ${emphasize ? "text-base" : ""}`}
      >
        {value}
      </span>
    </div>
  );
}
