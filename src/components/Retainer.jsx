import WhatsAppCTA from "@/components/WhatsAppCTA";
import PlanTier from "@/components/retainer/PlanTier";
import Section from "@/components/ui/Section";

/**
 * Suscripción de servicios profesionales (Team as a Service): tres niveles comparables, orientación
 * inicial y condiciones. Los datos salen de copy.retainer; los mensajes de WhatsApp, de lib/retainer.js.
 */
export default function Retainer({ copy }) {
  const r = copy.retainer;
  const hint = copy.whatsapp.newTabHint;

  return (
    <Section id="retainer" tone="mist" labelledBy="retainer-title">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent-deep">{r.eyebrow}</p>
        <h2 id="retainer-title" className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-carbon sm:text-4xl">
          {r.title}
        </h2>
        <p className="mt-4 text-pretty text-lg leading-relaxed text-carbon/75">{r.intro}</p>
      </div>

      <ul className="mt-14 grid grid-cols-1 gap-x-6 gap-y-10 lg:grid-cols-3 lg:grid-rows-[auto_auto_1fr_auto] lg:gap-y-0">
        {r.items.map((plan) => (
          <PlanTier key={plan.id} plan={plan} labels={r} hint={hint} />
        ))}
      </ul>

      <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-carbon/70">
        {r.conditions} {r.currencyNote}
      </p>

      <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-4 rounded-2xl border border-carbon/10 bg-white px-6 py-8 text-center sm:px-10">
        <h3 className="font-display text-xl font-bold text-carbon">{r.orientation.title}</h3>
        <p className="max-w-xl text-pretty text-carbon/75">{r.orientation.text}</p>
        <WhatsAppCTA tone="light" label={r.orientation.button} message={r.orientation.whatsappMessage} hint={hint} track="retainer-orientacion" className="mt-2" />
      </div>

      <div className="mt-16 border-t border-carbon/10 pt-10">
        <h3 className="font-display text-xl font-bold text-carbon">{r.garantiasTitle}</h3>
        <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {r.garantias.map((item) => (
            <div key={item.label}>
              <h4 className="font-display font-semibold text-carbon">{item.label}</h4>
              <p className="mt-2 text-sm text-carbon/70">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
