import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export function Input({
  label,
  id: idProp,
  error,
  hint,
  leftIcon: LeftIcon,
  className = "",
  inputClassName = "",
  type = "text",
  ...inputProps
}) {
  const genId = useId();
  const id = idProp ?? genId;
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <div className={`space-y-2 text-sm ${className}`}>
      {label && (
        <label
          className="block font-semibold text-[var(--color-text-primary)]"
          htmlFor={id}
        >
          {label}
        </label>
      )}
      <div className="relative">
        {LeftIcon && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)]">
            <LeftIcon className="h-4 w-4" strokeWidth={2} aria-hidden />
          </span>
        )}
        <input
          id={id}
          type={inputType}
          className={`w-full rounded-xl border bg-[var(--color-surface)] py-3 text-[var(--color-text-primary)] shadow-inner outline-none transition placeholder:text-[var(--color-text-secondary)] placeholder:opacity-80 focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 ${
            LeftIcon ? "pl-10 pr-4" : "px-4"
          } ${isPassword ? "pr-12" : ""} ${
            error
              ? "border-[var(--color-danger)] focus:ring-[var(--color-danger)]/20"
              : "border-[var(--color-border)]"
          } ${inputClassName}`}
          {...inputProps}
        />
        {isPassword && (
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[var(--color-text-secondary)] transition hover:bg-[var(--color-background)] hover:text-[var(--color-primary)]"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        )}
      </div>
      {error && (
        <p className="text-xs font-medium text-[var(--color-danger)]">{error}</p>
      )}
      {hint && !error && (
        <p className="text-xs text-[var(--color-text-secondary)]">{hint}</p>
      )}
    </div>
  );
}
