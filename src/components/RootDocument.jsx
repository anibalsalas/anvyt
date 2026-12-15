import Script from "next/script";
import { figtree, jetbrainsMono } from "@/app/fonts";
import { getDictionary } from "@/i18n";
import { getOrganizationSchema } from "@/lib/organizationSchema";
import { GA_ID } from "@/lib/site";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import WhatsAppTracking from "@/components/WhatsAppTracking";

/** Documento HTML común a ambos idiomas: fuentes, JSON-LD, analítica opcional y botón flotante. */
export default function RootDocument({ locale, children }) {
  const copy = getDictionary(locale);
  const organizationSchema = getOrganizationSchema(copy, locale);

  return (
    <html lang={locale} className={`${figtree.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      {/* App Router: <head> en el layout raíz es válido; la regla es de pages/. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        {/* Marca que hay JS antes de pintar: habilita los estados iniciales de las animaciones (globals.css). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        {children}
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${GA_ID}");`}
            </Script>
            <WhatsAppTracking />
          </>
        )}
        <WhatsAppFloatingButton copy={copy} />
      </body>
    </html>
  );
}
