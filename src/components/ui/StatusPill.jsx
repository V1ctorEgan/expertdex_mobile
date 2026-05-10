const toneMap = {
  neutral:
    "bg-[var(--color-background)] text-[var(--color-text-secondary)] ring-[var(--color-border)]",
  success:
    "bg-[var(--color-success)]/12 text-[var(--color-success)] ring-[var(--color-success)]/25",
  warning:
    "bg-[var(--color-warning)]/15 text-[#b45309] ring-[var(--color-warning)]/30",
  info: "bg-[var(--color-primary)]/10 text-[var(--color-primary)] ring-[var(--color-primary)]/20",
};

export function StatusPill({ children, tone = "neutral" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ${toneMap[tone] ?? toneMap.neutral}`}
    >
      {children}
    </span>
  );
}
