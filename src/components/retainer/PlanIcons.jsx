// Iconos de línea (24x24, trazo currentColor) de los tres niveles de suscripción.
const PATHS = {
  support: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.5 3.1 8.2 7.5 9.5 4.4-1.3 7.5-5 7.5-9.5V6L12 3Z" />
      <path d="m8.8 12.2 2.3 2.3 4.2-4.6" />
    </>
  ),
  evolution: (
    <>
      <path d="M5 15c-1.2 1-1.7 3.3-1.7 5.7 2.4 0 4.7-.5 5.7-1.7" />
      <path d="M9 15.5 8.5 11l-3 .5 2-3.5 3.5-.5M14 17l.5 4.5 3-.5-.5-3.5" />
      <path d="M9.5 14.5c0-4.7 3.9-9.8 11.2-10.7.1 7.3-5 11.2-9.7 11.2" />
      <circle cx="15.6" cy="8.4" r="1.2" />
    </>
  ),
  dedicated: (
    <>
      <path d="m12 3 8.5 4.5L12 12 3.5 7.5 12 3Z" />
      <path d="m3.5 12 8.5 4.5 8.5-4.5" />
      <path d="m3.5 16.5 8.5 4.5 8.5-4.5" />
    </>
  ),
};

export default function PlanIcon({ id, className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {PATHS[id]}
    </svg>
  );
}
