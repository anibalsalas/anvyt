// Ruta delgada: el contenido vive en src/views/PrivacidadView.jsx (compartida por ambos idiomas).
import PrivacidadView from "@/views/PrivacidadView";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/lib/metadata";

const LOCALE = "en";
const copy = getDictionary(LOCALE);

export const metadata = pageMetadata({
  locale: LOCALE,
  path: "privacidad",
  title: copy.privacidad.metaTitle,
  description: copy.privacidad.metaDescription,
  siteName: copy.nav.brand,
});

export default function Page() {
  return <PrivacidadView locale={LOCALE} />;
}
