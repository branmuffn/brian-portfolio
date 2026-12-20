// Drawn icons for the arrows, Close and "opens elsewhere" marks (they replaced the typed ‹ › ✕ ↗, which every
// font draws differently). 1em square, so each one takes the size and color of the text around it.
const PATHS = {
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  close: "M6 6l12 12M18 6L6 18",
  external: "M7 17L17 7M9 7h8v8",
  play: "M8 5.5v13l10.5-6.5z",
} as const;

export function Glyph({ name, className = "" }: { name: keyof typeof PATHS; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`inline-block shrink-0 align-[-0.125em] ${className}`}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
