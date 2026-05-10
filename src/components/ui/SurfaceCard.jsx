export function SurfaceCard({ children, className = "", padding = "p-5" }) {
  return (
    <div
      className={`rounded-2xl bg-[var(--color-surface)] shadow-[var(--shadow-card)] ring-1 ring-[var(--color-border)]/80 ${padding} ${className}`}
    >
      {children}
    </div>
  );
}
