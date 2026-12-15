import Link from "next/link";
import { getDictionary } from "@/i18n";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import ArrowIcon from "@/components/ui/ArrowIcon";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import { localePath } from "@/lib/routes";
import { navLabel } from "@/lib/content";

export default function NosotrosView({ locale }) {
  const copy = getDictionary(locale);
  const n = copy.nosotrosPage;
  const f = n.founder;

  return (
    <PageShell locale={locale} path="nosotros">
      <PageHero
        breadcrumb={{ label: copy.soluciones.breadcrumbLabel, items: [{ label: copy.soluciones.breadcrumbHome, href: localePath(locale) }, { label: navLabel(copy, "nosotros") }] }}
        title={n.title}
        intro={n.intro}
      />

      <Section labelledBy="founder-title">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-16">
          <div>
            <SectionHeader id="founder-title" title={f.title} />
            <p className="mt-6 font-display text-2xl font-bold text-carbon">{f.name}</p>
            <p className="text-carbon/70">{f.role}</p>
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-carbon/80">
              {f.bio.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <WhatsAppCTA tone="light" label={f.contact} message={copy.cierre.whatsappMessage} hint={copy.whatsapp.newTabHint} track="nosotros" className="mt-8" />
          </div>
          <aside className="rounded-2xl bg-mist p-6 lg:self-start">
            <h3 className="font-display text-lg font-bold text-carbon">{f.skillsLabel}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {f.skills.map((sk) => (
                <li key={sk} className="rounded-full border border-carbon/15 bg-white px-3 py-1.5 text-sm text-carbon/80">
                  {sk}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      <Section tone="mist" labelledBy="trayectoria-title">
        <SectionHeader id="trayectoria-title" title={n.trajectory.title} intro={n.trajectory.text} />
        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {copy.casos.items.map((caso) => (
            <li key={caso.slug}>
              <Link
                href={localePath(locale, `casos/${caso.slug}`)}
                className="group flex h-full flex-col rounded-2xl border border-carbon/10 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-accent-deep/30 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-deep"
              >
                <h3 className="font-display text-xl font-bold text-carbon">{caso.system}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-carbon/75">{caso.result}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent-deep">
                  {n.trajectory.viewLabel}
                  <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="dark" labelledBy="principios-title">
        <SectionHeader id="principios-title" title={n.principles.title} dark />
        <dl className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {n.principles.items.map((pr) => (
            <div key={pr.title} className="border-l-2 border-brand/50 pl-5">
              <dt className="font-display text-lg font-bold text-white">{pr.title}</dt>
              <dd className="mt-1.5 leading-relaxed text-white/75">{pr.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section labelledBy="hiring-title">
        <SectionHeader id="hiring-title" title={n.hiring.title} />
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {n.hiring.items.map((h) => (
            <li key={h.title} className="rounded-2xl border border-carbon/10 p-6">
              <h3 className="font-display text-lg font-bold text-carbon">{h.title}</h3>
              <p className="mt-2 leading-relaxed text-carbon/75">{h.text}</p>
            </li>
          ))}
        </ul>
      </Section>
    </PageShell>
  );
}
