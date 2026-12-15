import Link from "next/link";
import { getDictionary } from "@/i18n";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import StatusBadge from "@/components/ui/StatusBadge";
import TextLink from "@/components/ui/TextLink";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import { localePath } from "@/lib/routes";
import { LINES } from "@/lib/lines";
import { getSolucion, navLabel, solucionPath } from "@/lib/content";

export default function ProductoView({ locale, producto: prod }) {
  const copy = getDictionary(locale);
  const p = copy.productos;
  const soluciones = prod.solutions.map((slug) => getSolucion(locale, slug)).filter(Boolean);
  const productsPath = localePath(locale, LINES.products.path);

  return (
    <PageShell locale={locale} path={`${LINES.products.path}/${prod.slug}`}>
      <PageHero
        breadcrumb={{
          label: p.breadcrumbLabel,
          items: [
            { label: p.breadcrumbHome, href: localePath(locale) },
            { label: navLabel(copy, LINES.products.path), href: productsPath },
            { label: prod.name },
          ],
        }}
        title={prod.name}
        intro={prod.tagline}
      >
        <p className="flex items-center gap-3 text-sm text-white/75">
          <span>{p.statusLabel}:</span>
          <StatusBadge status={prod.status} label={p.statuses[prod.status]} />
        </p>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-16">
          <div className="space-y-12">
            <section>
              <h2 className="font-display text-2xl font-bold text-carbon">{p.problemLabel}</h2>
              <p className="mt-3 text-lg leading-relaxed text-carbon/75">{prod.problem}</p>
            </section>
            <section>
              <h2 className="font-display text-2xl font-bold text-carbon">{p.capabilitiesLabel}</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {prod.capabilities.map((cap) => (
                  <li key={cap} className="rounded-xl border border-carbon/10 p-4 text-carbon/80">
                    {cap}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-carbon/65">{p.capabilitiesNote}</p>
            </section>
            <section className="rounded-2xl bg-mist p-6">
              <h2 className="font-display text-lg font-bold text-accent-deep">{p.aiLabel}</h2>
              <p className="mt-2 leading-relaxed text-carbon/80">{prod.ai}</p>
            </section>
            <section>
              <h2 className="font-display text-lg font-bold text-carbon">{p.forLabel}</h2>
              <p className="mt-2 leading-relaxed text-carbon/75">{prod.for}</p>
            </section>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <section className="rounded-2xl bg-ink p-6 text-white">
              <h2 className="font-display text-lg font-bold">{p.earlyAccessCta}</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{p.earlyAccessText}</p>
              <WhatsAppCTA
                label={p.earlyAccessCta}
                message={p.earlyAccessMessage.replace("{product}", prod.name)}
                hint={copy.whatsapp.newTabHint}
                track={`producto-${prod.slug}`}
                className="mt-5 w-full"
              />
            </section>
            {soluciones.length > 0 && (
              <section className="rounded-2xl border border-carbon/10 p-6">
                <h2 className="font-display text-lg font-bold text-carbon">{p.solutionsLabel}</h2>
                <ul className="mt-3 space-y-1">
                  {soluciones.map((sol) => (
                    <li key={sol.slug}>
                      <Link href={solucionPath(locale, sol.slug)} className="inline-flex py-1.5 font-semibold text-accent-deep underline decoration-accent-deep/30 underline-offset-4 hover:decoration-accent-deep">
                        {sol.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <TextLink href={productsPath}>{p.backLink}</TextLink>
          </aside>
        </div>
      </Section>
    </PageShell>
  );
}
