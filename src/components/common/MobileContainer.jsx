import { branding } from "../../constants/branding.js";

/**
 * Centers the mobile shell and applies Findhaul page background + horizontal padding.
 */
export function MobileContainer({
  children,
  className = "",
  padded = true,
  maxWidthClass = "max-w-md",
}) {
  return (
    <div
      className={`flex min-h-full w-full justify-center ${className}`}
      style={{ backgroundColor: branding.colors.background }}
    >
      <div
        className={`w-full ${maxWidthClass} ${padded ? "px-4 sm:px-5" : ""}`}
      >
        {children}
      </div>
    </div>
  );
}
