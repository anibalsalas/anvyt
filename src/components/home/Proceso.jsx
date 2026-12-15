import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import ProgressMotion from "@/components/motion/ProgressMotion";

/** Proceso por etapas. Aquí la numeración sí aporta: el orden importa. */
export default function Proceso({ copy }) {
  const p = copy.proceso;
  return (
    <Section id="proceso" tone="dark" labelledBy="proceso-title" className="overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-30" />
      <SectionHeader id="proceso-title" title={p.title} intro={p.intro} dark className="relative" />
      <ProgressMotion className="relative mt-14">
        {/* pista horizontal (escritorio) y vertical (móvil) */}
        <div aria-hidden="true" className="absolute left-0 right-0 top-[1.125rem] hidden h-0.5 bg-white/10 lg:block">
          <div data-progress="x" className="h-full origin-left bg-brand" />
        </div>
        <div aria-hidden="true" className="absolute bottom-4 left-[1.125rem] top-4 w-0.5 bg-white/10 lg:hidden">
          <div data-progress="y" className="h-full w-full origin-top bg-brand" />
        </div>
        <ol className="relative grid gap-8 lg:grid-cols-6 lg:gap-6">
          {p.steps.map((step, i) => (
            <li key={step.title} className="flex gap-5 lg:flex-col lg:gap-0">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand/60 bg-ink font-mono text-sm font-semibold text-brand">
                {i + 1}
              </span>
              <div className="lg:mt-5">
                <h3 className="font-display text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </ProgressMotion>
    </Section>
  );
}
