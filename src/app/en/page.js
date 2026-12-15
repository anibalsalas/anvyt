// Ruta delgada: el contenido vive en src/views/HomeView.jsx (compartida por ambos idiomas).
import HomeView from "@/views/HomeView";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/lib/metadata";

const LOCALE = "en";
const copy = getDictionary(LOCALE);

export const metadata = pageMetadata({
  locale: LOCALE,
  path: "",
  title: copy.meta.title,
  description: copy.meta.description,
  siteName: copy.nav.brand,
});

export default function Page() {
  return <HomeView locale={LOCALE} />;
}
