import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

// Bento asimétrico: el primer bloque manda; el cierre ocupa el ancho que deja el último bloque.
const SPANS = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

export default function Diferencial({ copy }) {
  const d = copy.diferencial;
  return (
    <Section id="diferencial" labelledBy="diferencial-title">
      <SectionHeader id="diferencial-title" title={d.title} intro={d.intro} />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {d.items.map((item, i) => (
          <li
            key={item.title}
            className={`rounded-2xl border p-6 sm:p-7 ${SPANS[i] ?? "lg:col-span-2"} ${
              i === 0 ? "border-ink bg-ink text-white sm:col-span-2" : "border-carbon/10 bg-mist text-carbon"
            }`}
          >
            <h3 className={`font-display font-bold ${i === 0 ? "text-2xl text-brand sm:text-3xl" : "text-lg"}`}>{item.title}</h3>
            <p className={`mt-2 leading-relaxed ${i === 0 ? "max-w-md text-white/75" : "text-carbon/75"}`}>{item.text}</p>
          </li>
        ))}
        <li className="flex items-center rounded-2xl border border-accent-deep/25 bg-white p-6 sm:col-span-2 sm:p-7 lg:col-span-4">
          <p className="text-balance font-display text-2xl font-bold leading-snug text-carbon sm:text-3xl">{d.closing}</p>
        </li>
      </ul>
    </Section>
  );
}
