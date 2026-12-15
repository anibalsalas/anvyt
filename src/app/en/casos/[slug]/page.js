import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import CasoDetalle from "@/components/CasoDetalle";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getCasoBySlug, getAllCasosSlugs } from "@/lib/casos";

const LOCALE = "en";
const copy = getDictionary(LOCALE);

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCasosSlugs();
}

export function generateMetadata({ params }) {
  const caso = getCasoBySlug(LOCALE, params.slug);
  if (!caso) return {};
  return pageMetadata({
    locale: LOCALE,
    path: `casos/${caso.slug}`,
    title: caso.metaTitle,
    description: caso.metaDescription,
    siteName: copy.nav.brand,
    type: "article",
  });
}

export default function CasoPage({ params }) {
  const caso = getCasoBySlug(LOCALE, params.slug);
  if (!caso) notFound();
  return (
    <PageShell locale={LOCALE} path={`casos/${caso.slug}`}>
      <CasoDetalle copy={copy} locale={LOCALE} caso={caso} />
    </PageShell>
  );
}
