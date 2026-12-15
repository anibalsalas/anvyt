import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getDictionary } from "@/i18n";
import { localePath, otherLocale } from "@/lib/routes";

/**
 * Estructura común de toda página: navegación, contenido principal y pie.
 * `path` es la ruta sin idioma ("" para la home); con ella se arma el enlace al otro idioma.
 */
export default function PageShell({ locale, path = "", children }) {
  const copy = getDictionary(locale);
  return (
    <>
      <Nav copy={copy} locale={locale} otherLocaleHref={localePath(otherLocale(locale), path)} />
      <main id="contenido">{children}</main>
      <Footer copy={copy} locale={locale} />
    </>
  );
}
