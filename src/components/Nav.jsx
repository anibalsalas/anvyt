import NavBar from "@/components/NavBar";

/**
 * Componente de servidor: pasa al cliente solo los textos de la navegación.
 * Pasar `copy` entero a un componente "use client" serializa todo el diccionario en cada página.
 */
export default function Nav({ copy, locale, otherLocaleHref }) {
  return (
    <NavBar
      nav={copy.nav}
      whatsappMessage={copy.whatsapp.defaultMessage}
      newTabHint={copy.whatsapp.newTabHint}
      locale={locale}
      otherLocaleHref={otherLocaleHref}
    />
  );
}
