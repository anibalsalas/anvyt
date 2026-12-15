import "../globals.css";
import RootDocument from "@/components/RootDocument";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";

const LOCALE = "es";
const copy = getDictionary(LOCALE);

// Valores por defecto; cada página define los suyos con pageMetadata.
export const metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata({ locale: LOCALE, title: copy.meta.title, description: copy.meta.description, siteName: copy.nav.brand }),
};

export default function EsRootLayout({ children }) {
  return <RootDocument locale={LOCALE}>{children}</RootDocument>;
}
