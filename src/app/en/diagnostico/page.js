// Ruta delgada: el contenido vive en src/views/DiagnosticoView.jsx (compartida por ambos idiomas).
import DiagnosticoView from "@/views/DiagnosticoView";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/lib/metadata";

const LOCALE = "en";
const copy = getDictionary(LOCALE);

export const metadata = pageMetadata({
  locale: LOCALE,
  path: "diagnostico",
  title: copy.diagnostico.metaTitle,
  description: copy.diagnostico.metaDescription,
  siteName: copy.nav.brand,
});

export default function Page() {
  return <DiagnosticoView locale={LOCALE} />;
}
