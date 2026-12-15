import WhatsAppCTA from "@/components/WhatsAppCTA";
import PlanIcon from "@/components/retainer/PlanIcons";
import { planWhatsappMessage } from "@/lib/retainer";

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="mt-[3px] h-4 w-4 shrink-0 text-accent-deep">
      <path d="m4.5 10.5 3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Un nivel de suscripción. En escritorio las cuatro filas (cabecera, precio, cuerpo, CTA) usan subgrid:
 * se alinean entre tarjetas aunque cambie el largo del texto. En móvil se apilan en una columna.
 * Es un componente de servidor: no hay estado, solo CSS (hover y focus-within).
 */
export default function PlanTier({ plan, labels, hint }) {
  const { price, featured } = plan;

  return (
    <li
      className={`group relative grid rounded-2xl border bg-white p-6 lg:p-5 xl:p-6 transition-[transform,box-shadow,border-color] duration-200 ease-out focus-within:border-accent-deep hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:row-span-4 lg:grid-rows-subgrid ${
        featured
          ? "border-accent shadow-md shadow-accent/10 ring-1 ring-accent hover:shadow-accent/20"
          : "border-carbon/10 shadow-sm hover:border-accent-deep/40"
      }`}
    >
      {featured && (
        <span className="absolute -top-3 left-6 lg:left-5 xl:left-6 rounded-full bg-accent-deep px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white">
          {plan.badge}
        </span>
      )}

      {/* 1 · Cabecera */}
      <div className="flex items-start gap-3">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
            featured ? "bg-accent/25 text-accent-deep" : "bg-mist text-accent-deep group-hover:bg-accent/20"
          }`}
        >
          <PlanIcon id={plan.id} className="h-5 w-5 transition-transform duration-200 group-hover:scale-110 motion-reduce:transform-none" />
        </span>
        <div>
          <h3 className="text-balance font-display text-xl font-bold leading-tight text-carbon">
            {plan.name}
          </h3>
          <p className="mt-1 text-sm text-carbon/70">{plan.kicker}</p>
        </div>
      </div>

      {/* 2 · Precio */}
      <p className="pb-5 pt-5 lg:pt-6">
        {price.qualifier && (
          <>
            <span className="text-sm font-medium text-carbon/70">{price.qualifier}</span>{" "}
          </>
        )}
        <span className="font-display text-4xl font-bold tracking-tight text-accent-deep">{price.amount}</span>{" "}
        <span className="block pt-0.5 text-sm text-carbon/70">
          {price.tax ? `${price.tax} ${price.period}` : price.period}
        </span>
      </p>

      {/* 3 · Cuerpo */}
      <div className="border-t border-carbon/10 pt-5">
        <p className={featured ? "font-display text-lg font-bold leading-snug text-carbon" : "leading-relaxed text-carbon/80"}>
          {plan.tagline}
        </p>
        {plan.description && <p className="mt-2 text-sm leading-relaxed text-carbon/75">{plan.description}</p>}

        <p className="mt-5 text-sm leading-relaxed text-carbon/80">
          <span className="font-semibold text-carbon">{labels.audienceLabel}: </span>
          {plan.audience}
        </p>

        <p className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-accent-deep">{labels.includesLabel}</p>
        <ul className="mt-3 space-y-2.5">
          {plan.benefits.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm leading-snug text-carbon/80">
              <CheckIcon />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* 4 · CTA */}
      <div className="pt-6">
        <WhatsAppCTA
          tone="light"
          variant={featured ? "solid" : "outline"}
          label={plan.cta}
          message={planWhatsappMessage(plan)}
          hint={hint}
          track={`retainer-${plan.id}`}
          className="w-full lg:!px-3 lg:!text-sm xl:!px-6 xl:!text-base"
        />
      </div>
    </li>
  );
}
