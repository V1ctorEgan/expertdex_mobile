const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-55 active:translate-y-px";

const variantClass = {
  primary: "text-white focus-visible:outline-[var(--color-primary)]",
  secondary:
    "focus-visible:outline-[var(--color-secondary)] shadow-md text-[#1a1a1a]",
  outline:
    "border-2 border-[var(--color-primary)] bg-transparent text-[var(--color-primary)] shadow-sm focus-visible:outline-[var(--color-primary)]",
  danger: "text-white focus-visible:outline-[var(--color-danger)]",
};

function Spinner() {
  return (
    <span
      className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
      aria-hidden
    />
  );
}

export function Button({
  children,
  type = "button",
  variant = "primary",
  loading = false,
  disabled = false,
  fullWidth = true,
  className = "",
  ...rest
}) {
  const style = {};
  if (variant === "primary") {
    style.backgroundColor = "var(--color-primary)";
    style.boxShadow = "0 8px 24px -6px rgb(13 71 161 / 0.45)";
  }
  if (variant === "secondary") {
    style.backgroundColor = "var(--color-secondary)";
    style.boxShadow = "0 8px 24px -6px rgb(255 143 0 / 0.35)";
  }
  if (variant === "danger") {
    style.backgroundColor = "var(--color-danger)";
    style.boxShadow = "0 8px 24px -6px rgb(239 68 68 / 0.35)";
  }

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`${base} ${variantClass[variant] ?? variantClass.primary} ${fullWidth ? "w-full" : "w-auto min-w-[8rem]"} ${className}`}
      style={Object.keys(style).length ? style : undefined}
      {...rest}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}
