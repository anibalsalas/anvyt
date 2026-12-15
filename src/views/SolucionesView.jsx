import Link from "next/link";
import { getDictionary } from "@/i18n";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import ArrowIcon from "@/components/ui/ArrowIcon";
import TextLink from "@/components/ui/TextLink";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import Planes from "@/components/Planes";
import { localePath } from "@/lib/routes";
import { LINES } from "@/lib/lines";
import { navLabel, solucionPath } from "@/lib/content";

export default function SolucionesView({ locale }) {
  const copy = getDictionary(locale);
  const s = copy.soluciones;
  return (
    <PageShell locale={locale} path={LINES.business.path}>
      <PageHero
        breadcrumb={{ label: s.breadcrumbLabel, items: [{ label: s.breadcrumbHome, href: localePath(locale) }, { label: navLabel(copy, LINES.business.path) }] }}
        title={s.title}
        intro={s.intro}
      >
        <TextLink href={localePath(locale, "diagnostico")} dark>
          {s.diagnosticoLink}
        </TextLink>
      </PageHero>

      <Section>
        <h2 className="sr-only">{s.selectorLabel}</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {s.items.map((item) => (
            <li key={item.slug}>
              <Link
                href={solucionPath(locale, item.slug)}
                className="group flex h-full flex-col rounded-2xl border border-carbon/10 bg-white p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-deep/30 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-deep"
              >
                <h3 className="font-display text-2xl font-bold text-carbon">{item.title}</h3>
                <p className="mt-2 text-carbon/75">{item.summary}</p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-carbon/70">{item.problem}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-accent-deep">
                  {s.detailLink}
                  <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Planes copy={copy} />

      <Section tone="navy">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{s.ctaTitle}</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/75">{s.ctaText}</p>
          <WhatsAppCTA
            size="lg"
            label={copy.hero.cta}
            message={copy.hero.whatsappMessage}
            hint={copy.whatsapp.newTabHint}
            track="soluciones"
            className="mt-8"
          />
        </div>
      </Section>
    </PageShell>
  );
}
