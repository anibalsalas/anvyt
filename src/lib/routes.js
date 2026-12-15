// Rutas por idioma: español en la raíz, inglés bajo /en/. Los segmentos son los mismos en ambos idiomas.
export function localePath(locale, path = "") {
  const clean = path.replace(/^\/+|\/+$/g, "");
  // Sin barra final (como sirve el export estático: /en, /soluciones), salvo la raíz "/".
  if (locale === "en") return clean ? `/en/${clean}` : "/en";
  return `/${clean}`;
}

export function otherLocale(locale) {
  return locale === "en" ? "es" : "en";
}
