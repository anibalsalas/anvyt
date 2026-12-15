import { localePath } from "@/lib/routes";

/**
 * Metadatos de una página en un idioma, con canonical y alternativas hreflang (incluido x-default).
 * `path` es el mismo en ambos idiomas, sin "/" inicial ("" para la home).
 */
export function pageMetadata({ locale, path = "", title, description, siteName, type = "website" }) {
  const url = localePath(locale, path);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "es-PE": localePath("es", path),
        "en-US": localePath("en", path),
        "x-default": localePath("es", path),
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      locale: locale === "en" ? "en_US" : "es_PE",
      type,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
