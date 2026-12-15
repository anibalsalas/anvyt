import { getDictionary } from "@/i18n";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import { localePath } from "@/lib/routes";

export default function PrivacidadView({ locale }) {
  const copy = getDictionary(locale);
  const p = copy.privacidad;
  return (
    <PageShell locale={locale} path="privacidad">
      <PageHero
        breadcrumb={{ label: copy.soluciones.breadcrumbLabel, items: [{ label: copy.soluciones.breadcrumbHome, href: localePath(locale) }, { label: p.title }] }}
        title={p.title}
        intro={p.updated}
      />
      <Section innerClassName="max-w-3xl">
        <div className="space-y-10">
          {p.sections.map((sec) => (
            <section key={sec.title}>
              <h2 className="font-display text-2xl font-bold text-carbon">{sec.title}</h2>
              {sec.body.map((para) => (
                <p key={para} className="mt-3 leading-relaxed text-carbon/80">
                  {para}
                </p>
              ))}
            </section>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
