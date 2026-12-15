// Ruta delgada: el contenido vive en src/views/SolucionesView.jsx (compartida por ambos idiomas).
import SolucionesView from "@/views/SolucionesView";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/lib/metadata";
import { LINES } from "@/lib/lines";

const LOCALE = "es";
const copy = getDictionary(LOCALE);

export const metadata = pageMetadata({
  locale: LOCALE,
  path: LINES.business.path,
  title: copy.soluciones.metaTitle,
  description: copy.soluciones.metaDescription,
  siteName: copy.nav.brand,
});

export default function Page() {
  return <SolucionesView locale={LOCALE} />;
}
