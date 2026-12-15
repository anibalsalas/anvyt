const PATHS = {
  right: "M4 10h12M11 5l5 5-5 5",
  down: "M10 4v12M5 11l5 5 5-5",
  left: "M16 10H4M9 5l-5 5 5 5",
};

/** Flecha SVG decorativa. Reemplaza los glifos de flecha de texto, que cada fuente dibuja distinto. */
export default function ArrowIcon({ direction = "right", className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={PATHS[direction]} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
