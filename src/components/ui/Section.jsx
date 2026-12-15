const TONES = {
  light: "bg-white text-carbon",
  mist: "bg-mist text-carbon",
  dark: "bg-ink text-white",
  navy: "bg-navy text-white",
};

/**
 * Contenedor de sección: fondo por tono, padding y ancho máximo comunes.
 * Usar siempre este componente para que el ritmo vertical sea el mismo en todo el sitio.
 */
export default function Section({ id, tone = "light", className = "", innerClassName = "", labelledBy, children }) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative px-4 py-20 sm:px-6 sm:py-24 lg:px-8 ${TONES[tone]} ${className}`}
    >
      <div className={`relative mx-auto max-w-7xl ${innerClassName}`}>{children}</div>
    </section>
  );
}

/** true si el tono es oscuro (para elegir colores de texto y foco). */
export function isDark(tone) {
  return tone === "dark" || tone === "navy";
}
