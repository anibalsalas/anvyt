import { whatsappLink } from "@/lib/whatsapp";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const SIZES = {
  sm: "min-h-10 gap-2 px-4 py-2 text-sm",
  md: "min-h-12 gap-2.5 px-6 py-3 text-sm sm:text-base",
  lg: "min-h-12 gap-3 px-7 py-3.5 text-base",
};

// "solid" es el CTA principal; "outline" es la versión secundaria (mismo verde, texto en ink) para
// tarjetas de comparación donde solo una opción debe destacar.
const VARIANTS = {
  solid: "bg-whatsapp hover:bg-whatsapp-hover",
  outline: "border-2 border-whatsapp bg-whatsapp/10 hover:bg-whatsapp",
};

// El anillo de foco debe verse sobre el fondo de la sección: blanco en oscuros, cian oscuro en claros.
const FOCUS = {
  dark: "focus-visible:outline-white",
  light: "focus-visible:outline-accent-deep",
};

/**
 * Único estilo de CTA del sitio: abre WhatsApp (único canal de contacto).
 * El texto e icono van en `ink`: el blanco no cumple contraste sobre el verde.
 * `hint` (copy.whatsapp.newTabHint) avisa a lectores de pantalla que se abre otra pestaña.
 * `track` identifica el botón en la analítica (ver WhatsAppTracking).
 */
export default function WhatsAppCTA({ message, label, hint, track, size = "md", tone = "dark", variant = "solid", className = "" }) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-track={track}
      className={`inline-flex items-center justify-center rounded-full text-center font-semibold leading-snug text-ink transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${VARIANTS[variant]} ${SIZES[size]} ${FOCUS[tone]} ${className}`}
    >
      <WhatsAppIcon className={size === "sm" ? "h-4 w-4 shrink-0" : "h-5 w-5 shrink-0"} />
      {label}
      {hint && <span className="sr-only"> {hint}</span>}
    </a>
  );
}
