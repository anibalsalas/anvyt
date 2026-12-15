import { siteUrl } from "@/lib/site";
import { localePath } from "@/lib/routes";

/**
 * JSON-LD de la organización. Solo datos verificables: sin dirección, teléfono público,
 * reseñas ni certificaciones. El fundador figura solo con su nombre de pila, como en el sitio.
 */
export function getOrganizationSchema(copy, locale = "es") {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: copy.nav.brand,
    url: `${siteUrl}${localePath(locale)}`,
    logo: `${siteUrl}/brand/logo.webp`,
    description: copy.meta.description,
    areaServed: { "@type": "Country", name: "Peru" },
    founder: { "@type": "Person", name: copy.nosotrosPage.founder.name },
    knowsAbout: copy.nosotrosPage.founder.skills,
  };
}
