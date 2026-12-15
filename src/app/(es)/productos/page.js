// Ruta delgada: el contenido vive en src/views/ProductosView.jsx (compartida por ambos idiomas).
import ProductosView from "@/views/ProductosView";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/lib/metadata";
import { LINES } from "@/lib/lines";

const LOCALE = "es";
const copy = getDictionary(LOCALE);

export const metadata = pageMetadata({
  locale: LOCALE,
  path: LINES.products.path,
  title: copy.productos.metaTitle,
  description: copy.productos.metaDescription,
  siteName: copy.nav.brand,
});

export default function Page() {
  return <ProductosView locale={LOCALE} />;
}
