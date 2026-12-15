import { getAllCasosSlugs } from "@/lib/casos";
import { siteUrl } from "@/lib/site";
import { localePath } from "@/lib/routes";
import { LINES } from "@/lib/lines";
import { solucionSlugs, productoSlugs } from "@/lib/content";

// Rutas sin idioma; cada una se publica en ES (raíz) y EN (/en/), con alternativas hreflang.
function paths() {
  return [
    { path: "", priority: 1 },
    { path: LINES.business.path, priority: 0.9 },
    { path: LINES.govtech.path, priority: 0.8 },
    { path: LINES.products.path, priority: 0.8 },
    { path: "nosotros", priority: 0.7 },
    { path: "diagnostico", priority: 0.7 },
    ...solucionSlugs().map(({ slug }) => ({ path: `${LINES.business.path}/${slug}`, priority: 0.7 })),
    ...productoSlugs().map(({ slug }) => ({ path: `${LINES.products.path}/${slug}`, priority: 0.5 })),
    ...getAllCasosSlugs().map(({ slug }) => ({ path: `casos/${slug}`, priority: 0.5 })),
    { path: "privacidad", priority: 0.2 },
  ];
}

const url = (locale, path) => `${siteUrl}${localePath(locale, path)}`.replace(/\/$/, "") || siteUrl;

export default function sitemap() {
  const lastModified = new Date();
  return paths().flatMap(({ path, priority }) =>
    ["es", "en"].map((locale) => ({
      url: url(locale, path),
      lastModified,
      changeFrequency: "monthly",
      priority: locale === "es" ? priority : Math.round(priority * 9) / 10,
      alternates: { languages: { "es-PE": url("es", path), "en-US": url("en", path) } },
    }))
  );
}
