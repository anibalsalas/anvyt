import { getDictionary } from "@/i18n";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import StatusBadge from "@/components/ui/StatusBadge";
import TextLink from "@/components/ui/TextLink";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import { localePath } from "@/lib/routes";
import { LINES } from "@/lib/lines";
import { navLabel } from "@/lib/content";

function InteropNodes({ interop }) {
  const n = interop.nodes;
  const Box = ({ title, items, highlight }) => (
    <div className={`rounded-2xl border p-5 ${highlight ? "border-brand/60 bg-navy" : "border-white/15 bg-white/5"}`}>
      <h3 className={`font-display text-lg font-bold ${highlight ? "text-brand" : "text-white"}`}>{title}</h3>
      {items && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {items.map((it) => (
            <li key={it} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/80">
              {it}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
  const Connector = () => (
    <div aria-hidden="true" className="flex items-center justify-center text-brand/60">
      <svg viewBox="0 0 40 20" className="h-5 w-10 rotate-90 md:rotate-0" fill="none">
        <path d="M2 10h36M8 4l-6 6 6 6M32 4l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
  return (
    <div className="mt-10 grid items-center gap-3 md:grid-cols-[1fr_auto_minmax(0,14rem)_auto_1fr]">
      <Box title={n.entity} items={interop.entityItems} />
      <Connector />
      <Box title={n.anvynt} highlight />
      <Connector />
      <Box title={n.state} items={interop.stateItems} />
    </div>
  );
}

export default function GovtechView({ locale }) {
  const copy = getDictionary(locale);
  const g = copy.govtech;
  // Mientras la línea no pueda venderse (LINES.govtech.sales), solo se ofrece información técnica.
  const sales = LINES.govtech.sales;
  const cta = sales
    ? { label: g.ctaSales, message: g.ctaSalesMessage }
    : { label: g.ctaInfo, message: g.ctaInfoMessage };

  return (
    <PageShell locale={locale} path={LINES.govtech.path}>
      <PageHero
        breadcrumb={{ label: g.breadcrumbLabel, items: [{ label: g.breadcrumbHome, href: localePath(locale) }, { label: navLabel(copy, LINES.govtech.path) }] }}
        title={g.title}
        intro={g.intro}
      >
        {!sales && (
          <div role="note" className="mb-8 max-w-2xl rounded-xl border border-brand/40 bg-brand/10 p-4">
            <p className="font-semibold text-white">{g.availabilityTitle}</p>
            <p className="mt-1 text-sm leading-relaxed text-white/80">{g.availabilityText}</p>
          </div>
        )}
        <WhatsAppCTA size="lg" label={cta.label} message={cta.message} hint={copy.whatsapp.newTabHint} track="govtech" />
      </PageHero>

      <Section labelledBy="gt-problems">
        <SectionHeader id="gt-problems" title={g.problems.title} />
        <ul className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {g.problems.items.map((it) => (
            <li key={it.title} className="border-l-2 border-accent-deep/40 pl-5">
              <h3 className="font-display text-lg font-bold text-carbon">{it.title}</h3>
              <p className="mt-1.5 leading-relaxed text-carbon/75">{it.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist" labelledBy="gt-families">
        <SectionHeader id="gt-families" title={g.families.title} intro={g.families.intro} />
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {g.families.items.map((f) => (
            <li key={f.slug} className="flex flex-col rounded-2xl border border-carbon/10 bg-white p-6">
              <StatusBadge status={f.status} label={g.families.statusLabels[f.status]} className="self-start" />
              <h3 className="mt-4 font-display text-xl font-bold text-carbon">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-carbon/75">{f.focus}</p>
              <ul className="mt-4 space-y-1.5 border-t border-carbon/10 pt-4 text-sm text-carbon/80">
                {f.items.map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent-deep" />
                    {x}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="dark" labelledBy="gt-interop" className="overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-30" />
        <div className="relative">
          <SectionHeader id="gt-interop" title={g.interop.title} intro={g.interop.text} dark />
          <InteropNodes interop={g.interop} />
          <p className="mt-6 text-sm text-white/65">{g.interop.note}</p>
        </div>
      </Section>

      <Section labelledBy="gt-ai">
        <SectionHeader id="gt-ai" title={g.ai.title} intro={g.ai.intro} />
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {g.ai.levels.map((lvl, i) => (
            <li
              key={lvl.title}
              className={`rounded-2xl p-6 ${i === g.ai.levels.length - 1 ? "bg-ink text-white" : "border border-carbon/10 bg-mist"}`}
            >
              <h3 className={`font-display text-lg font-bold ${i === g.ai.levels.length - 1 ? "text-brand" : "text-carbon"}`}>{lvl.title}</h3>
              <p className={`mt-2 leading-relaxed ${i === g.ai.levels.length - 1 ? "text-white/80" : "text-carbon/75"}`}>{lvl.text}</p>
            </li>
          ))}
        </ol>
        <ul className="mt-8 flex flex-wrap gap-2">
          {g.ai.uses.map((u) => (
            <li key={u} className="rounded-full border border-carbon/15 px-4 py-2 text-sm text-carbon/80">
              {u}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist" labelledBy="gt-gov">
        <SectionHeader id="gt-gov" title={g.governance.title} />
        <dl className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {g.governance.items.map((it) => (
            <div key={it.title}>
              <dt className="font-display text-lg font-bold text-carbon">{it.title}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-carbon/75">{it.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section labelledBy="gt-method">
        <SectionHeader id="gt-method" title={g.method.title} />
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {g.method.steps.map((st, i) => (
            <li key={st.title} className="border-t-2 border-accent-deep/50 pt-4">
              <span className="font-mono text-sm font-semibold text-accent-deep">{i + 1}</span>
              <h3 className="mt-1 font-display font-bold text-carbon">{st.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-carbon/75">{st.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="navy" labelledBy="gt-exp">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeader id="gt-exp" title={g.experience.title} intro={g.experience.text} dark />
          <div className="flex flex-col items-start gap-4">
            <TextLink href={localePath(locale, "nosotros")} dark>
              {g.experience.link}
            </TextLink>
            <WhatsAppCTA label={cta.label} message={cta.message} hint={copy.whatsapp.newTabHint} track="govtech-cierre" />
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
