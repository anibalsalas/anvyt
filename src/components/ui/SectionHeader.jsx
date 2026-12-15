/**
 * Encabezado de sección: título y entrada opcional. Sin eyebrow ni numeración (decisión de diseño:
 * el título debe bastar). `dark` ajusta los colores al fondo.
 */
export default function SectionHeader({ id, title, intro, dark = false, as: Tag = "h2", className = "" }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <Tag
        id={id}
        className={`text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl ${dark ? "text-white" : "text-carbon"}`}
      >
        {title}
      </Tag>
      {intro && (
        <p className={`mt-4 text-pretty text-lg leading-relaxed ${dark ? "text-white/75" : "text-carbon/75"}`}>{intro}</p>
      )}
    </div>
  );
}
