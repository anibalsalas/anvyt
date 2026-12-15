import Link from "next/link";
import { getDictionary } from "@/i18n";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import StatusBadge from "@/components/ui/StatusBadge";
import ArrowIcon from "@/components/ui/ArrowIcon";
import TextLink from "@/components/ui/TextLink";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import { localePath } from "@/lib/routes";
import { LINES } from "@/lib/lines";
import { getProducto, navLabel, productoPath, solucionPath } from "@/lib/content";

function Check() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-accent-deep">
      <path d="M5 10.5l3 3L15 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SolucionView({ locale, solucion: item }) {
  const copy = getDictionary(locale);
  const s = copy.soluciones;
  const p = copy.productos;
  const productos = item.products.map((slug) => getProducto(locale, slug)).filter(Boolean);
  const otras = s.items.filter((x) => x.slug !== item.slug);

  return (
    <PageShell locale={locale} path={`${LINES.business.path}/${item.slug}`}>
      <PageHero
        breadcrumb={{
          label: s.breadcrumbLabel,
          items: [
            { label: s.breadcrumbHome, href: localePath(locale) },
            { label: navLabel(copy, LINES.business.path), href: localePath(locale, LINES.business.path) },
            { label: item.title },
          ],
        }}
        title={item.title}
        intro={item.summary}
      >
        <WhatsAppCTA size="lg" label={s.ctaTitle} message={item.whatsappMessage} hint={copy.whatsapp.newTabHint} track={`solucion-${item.slug}`} />
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-16">
          <div className="space-y-12">
            <section>
              <h2 className="font-display text-2xl font-bold text-carbon">{s.problemLabel}</h2>
              <p className="mt-3 text-lg leading-relaxed text-carbon/75">{item.problem}</p>
            </section>
            <section>
              <h2 className="font-display text-2xl font-bold text-carbon">{s.solutionLabel}</h2>
              <p className="mt-3 text-lg leading-relaxed text-carbon/75">{item.solution}</p>
              <ul className="mt-6 space-y-3">
                {item.capabilities.map((cap) => (
                  <li key={cap} className="flex gap-3 text-carbon/80">
                    <Check />
                    {cap}
                  </li>
                ))}
              </ul>
            </section>
            <div className="grid gap-4 sm:grid-cols-2">
              <section className="rounded-2xl bg-mist p-6">
                <h2 className="font-display text-lg font-bold text-accent-deep">{s.aiLabel}</h2>
                <p className="mt-2 leading-relaxed text-carbon/80">{item.ai}</p>
              </section>
              <section className="rounded-2xl border border-carbon/10 p-6">
                <h2 className="font-display text-lg font-bold text-carbon">{s.humanLabel}</h2>
                <p className="mt-2 leading-relaxed text-carbon/80">{item.human}</p>
              </section>
            </div>
            <section>
              <h2 className="font-display text-2xl font-bold text-carbon">{s.benefitsLabel}</h2>
              <ul className="mt-4 space-y-3">
                {item.benefits.map((b) => (
                  <li key={b} className="flex gap-3 text-carbon/80">
                    <Check />
                    {b}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-carbon/65">{s.benefitsNote}</p>
            </section>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            {productos.length > 0 && (
              <section className="rounded-2xl border border-carbon/10 p-6">
                <h2 className="font-display text-lg font-bold text-carbon">{s.productsLabel}</h2>
                <ul className="mt-4 space-y-3">
                  {productos.map((prod) => (
                    <li key={prod.slug}>
                      <Link
                        href={productoPath(locale, prod.slug)}
                        className="group block rounded-xl p-3 transition-colors hover:bg-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-deep"
                      >
                        <span className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-semibold text-carbon">{prod.name}</span>
                          <StatusBadge status={prod.status} label={p.statuses[prod.status]} />
                        </span>
                        <span className="mt-1 block text-sm text-carbon/70">{prod.tagline}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <div className="mt-6">
              <TextLink href={localePath(locale, "diagnostico")}>{s.diagnosticoLink}</TextLink>
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="mist">
        <h2 className="font-display text-2xl font-bold text-carbon">{s.selectorLabel}</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {otras.map((o) => (
            <li key={o.slug}>
              <Link
                href={solucionPath(locale, o.slug)}
                className="group flex h-full items-start justify-between gap-2 rounded-xl border border-carbon/10 bg-white p-4 font-semibold text-carbon transition-colors hover:border-accent-deep/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-deep"
              >
                {o.title}
                <ArrowIcon className="mt-1 h-4 w-4 text-accent-deep transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </PageShell>
  );
}
