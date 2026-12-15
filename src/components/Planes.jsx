import PlanCard from "@/components/PlanCard";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Planes({ copy }) {
  // PlanCard es de cliente: recibe solo sus etiquetas, no la lista completa de planes.
  const { items, quote, title, currencyNote, ...labels } = copy.planes;

  return (
    <section id="planes" aria-labelledby="formas-title" className="relative overflow-hidden bg-ink px-4 py-24 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-40" />
      <div className="relative mx-auto max-w-7xl">
        {/* "Formas de trabajo" agrupa Planes y Retainer; los paquetes son la primera forma. */}
        <SectionHeader id="formas-title" title={copy.formas.title} intro={copy.formas.intro} dark />
        <h3 className="mb-8 mt-12 font-display text-xl font-semibold text-white">{title}</h3>
        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {items.map((plan) => (
            <PlanCard key={plan.name} plan={plan} labels={{ ...labels, newTabHint: copy.whatsapp.newTabHint }} featured={plan.name === "MVP / Core App"} />
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-white/60">{currencyNote}</p>
        <div className="mt-10 flex justify-center">
          <WhatsAppCTA label={quote.button} message={quote.whatsappMessage} hint={copy.whatsapp.newTabHint} track="planes" />
        </div>
      </div>
    </section>
  );
}
