// Ruta delgada: el contenido vive en src/views/NosotrosView.jsx (compartida por ambos idiomas).
import NosotrosView from "@/views/NosotrosView";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/lib/metadata";

const LOCALE = "en";
const copy = getDictionary(LOCALE);

export const metadata = pageMetadata({
  locale: LOCALE,
  path: "nosotros",
  title: copy.nosotrosPage.metaTitle,
  description: copy.nosotrosPage.metaDescription,
  siteName: copy.nav.brand,
});

export default function Page() {
  return <NosotrosView locale={LOCALE} />;
}
