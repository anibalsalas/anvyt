// Ruta delgada: el contenido vive en src/views/SolucionView.jsx (compartida por ambos idiomas).
import { notFound } from "next/navigation";
import SolucionView from "@/views/SolucionView";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/lib/metadata";
import { LINES } from "@/lib/lines";
import { getSolucion, solucionSlugs } from "@/lib/content";

const LOCALE = "es";
const copy = getDictionary(LOCALE);

export const dynamicParams = false;

export function generateStaticParams() {
  return solucionSlugs();
}

export function generateMetadata({ params }) {
  const item = getSolucion(LOCALE, params.slug);
  if (!item) return {};
  return pageMetadata({
    locale: LOCALE,
    path: `${LINES.business.path}/${item.slug}`,
    title: item.metaTitle,
    description: item.metaDescription,
    siteName: copy.nav.brand,
    type: "article",
  });
}

export default function Page({ params }) {
  const item = getSolucion(LOCALE, params.slug);
  if (!item) notFound();
  return <SolucionView locale={LOCALE} solucion={item} />;
}
