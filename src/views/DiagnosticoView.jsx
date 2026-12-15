import { getDictionary } from "@/i18n";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import Diagnostico from "@/components/Diagnostico";
import { localePath } from "@/lib/routes";
import { LINES } from "@/lib/lines";
import { getProductos, getSoluciones, productoPath, solucionPath } from "@/lib/content";

export default function DiagnosticoView({ locale }) {
  const copy = getDictionary(locale);
  const d = copy.diagnostico;
  // Solo lo que el cuestionario necesita: el componente es de cliente.
  const solutions = getSoluciones(locale).map(({ slug, title, products }) => ({ slug, title, products, href: solucionPath(locale, slug) }));
  const products = Object.fromEntries(
    getProductos(locale).map((p) => [
      p.slug,
      { name: p.name, status: p.status, statusLabel: copy.productos.statuses[p.status], href: productoPath(locale, p.slug) },
    ])
  );

  return (
    <PageShell locale={locale} path="diagnostico">
      <PageHero
        breadcrumb={{ label: copy.soluciones.breadcrumbLabel, items: [{ label: copy.soluciones.breadcrumbHome, href: localePath(locale) }, { label: copy.footer.links.find((l) => l.href === "diagnostico")?.label ?? d.title }] }}
        title={d.title}
        intro={d.intro}
      />
      <Section tone="mist" innerClassName="max-w-3xl">
        <Diagnostico
          d={d}
          solutions={solutions}
          products={products}
          newTabHint={copy.whatsapp.newTabHint}
          govtechHref={localePath(locale, LINES.govtech.path)}
        />
      </Section>
    </PageShell>
  );
}
