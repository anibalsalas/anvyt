// Ruta delgada: el contenido vive en src/views/GovtechView.jsx (compartida por ambos idiomas).
import GovtechView from "@/views/GovtechView";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/lib/metadata";
import { LINES } from "@/lib/lines";

const LOCALE = "en";
const copy = getDictionary(LOCALE);

export const metadata = pageMetadata({
  locale: LOCALE,
  path: LINES.govtech.path,
  title: copy.govtech.metaTitle,
  description: copy.govtech.metaDescription,
  siteName: copy.nav.brand,
});

export default function Page() {
  return <GovtechView locale={LOCALE} />;
}
