import { branding } from "../../constants/branding.js";
import logoSrc from "../../assets/images/findhaul-logo-transparent.png";

const sizeMap = {
  sm: { img: "h-9 w-auto max-w-[160px]", text: "text-lg", gap: "gap-2.5" },
  md: { img: "h-12 w-auto max-w-[200px]", text: "text-xl", gap: "gap-3" },
  lg: { img: "size-38 w-auto ", text: "text-2xl", gap: "gap-3" },
  // lg: { img: "h-[4.5rem] w-auto max-w-[280px]", text: "text-2xl", gap: "gap-3" },
};

/**
 * Official Findhaul mark (uploaded PNG). Optional typographic wordmark for layouts where type should stay razor-sharp.
 * @param {'sm'|'md'|'lg'} size
 * @param {boolean} showText — typographic Find / haul (use on light headers; splash usually uses image only)
 * @param {'light'|'dark'} surface — wordmark contrast
 * @param {'horizontal'|'vertical'} layout
 */
export function AppLogo({
  size = "md",
  showText = false,
  surface = "light",
  layout = "vertical",
  className = "",
}) {
  const s = sizeMap[size] ?? sizeMap.md;
  const textTone =
    surface === "dark"
      ? "text-white [&_.fh-accent]:text-amber-300"
      : "text-[var(--color-primary)] [&_.fh-accent]:text-[var(--color-secondary)]";

  const wordmark = (
    <span
      className={`inline font-bold italic tracking-tight ${s.text} leading-none ${textTone}`}
    >
      <span>Find</span>
      <span className="fh-accent">haul</span>
    </span>
  );

  const img = (
    <img
      src={logoSrc}
      alt={`${branding.appName} — ${branding.tagline}`}
      className={`${s.img} object-contain select-none ${layout === "vertical" && !showText ? "drop-shadow-md animate-findhaul-logo" : "drop-shadow-sm"}`}
    />
  );

  if (!showText) {
    return (
      <div className={`flex items-center justify-center ${className}`}>{img}</div>
    );
  }

  if (layout === "horizontal") {
    return (
      <div
        className={`flex flex-row items-center justify-center ${s.gap} ${className}`}
      >
        {img}
        {wordmark}
      </div>
    );
  }

  return (
    <div
      className={`flex  flex-col items-center justify-center ${s.gap} ${className}`}
    >
      {img}
      {wordmark}
    </div>
  );
}
