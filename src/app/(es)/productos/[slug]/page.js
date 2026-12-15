// Ruta delgada: el contenido vive en src/views/ProductoView.jsx (compartida por ambos idiomas).
import { notFound } from "next/navigation";
import ProductoView from "@/views/ProductoView";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/lib/metadata";
import { LINES } from "@/lib/lines";
import { getProducto, productoSlugs } from "@/lib/content";

const LOCALE = "es";
const copy = getDictionary(LOCALE);

export const dynamicParams = false;

export function generateStaticParams() {
  return productoSlugs();
}

export function generateMetadata({ params }) {
  const item = getProducto(LOCALE, params.slug);
  if (!item) return {};
  return pageMetadata({
    locale: LOCALE,
    path: `${LINES.products.path}/${item.slug}`,
    title: `${item.name}: ${item.tagline} | ${copy.nav.brand}`,
    description: item.problem,
    siteName: copy.nav.brand,
    type: "article",
  });
}

export default function Page({ params }) {
  const item = getProducto(LOCALE, params.slug);
  if (!item) notFound();
  return <ProductoView locale={LOCALE} producto={item} />;
}
