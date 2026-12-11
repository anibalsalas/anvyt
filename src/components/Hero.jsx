import QuoteCTA from "@/components/QuoteCTA";
import SystemsPanel from "@/components/SystemsPanel";

export default function Hero({ copy, locale }) {
  const h = copy.hero;

  return (
    <section id="inicio" className="relative overflow-hidden bg-navy pt-32 sm:pt-40">
      {/* fondo: un solo resplandor cian y cuadrícula técnica que se desvanece */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_25%,rgba(0,216,222,0.12),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-[0.08] [mask-image:linear-gradient(180deg,#000,transparent_85%)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8">
        <div>
          <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-white/60">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
            {h.eyebrow}
          </p>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl xl:text-[3.5rem]">
            {h.title}{" "}
            <span className="relative inline-block text-brand">
              {h.titleHighlight}
              <svg viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-2 w-full" aria-hidden="true" fill="none">
                <path d="M2 8 C 50 2, 120 2, 198 6" stroke="currentColor" strokeOpacity="0.7" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg sm:leading-8">{h.subtitle}</p>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <QuoteCTA variant="hero" copy={copy.planes.quote} label={h.cta} whatsappMessage={h.whatsappMessage} />
            <a
              href="#casos"
              className="group inline-flex items-center gap-2 py-3 text-base font-semibold text-white/80 underline decoration-white/30 underline-offset-[6px] transition-colors hover:text-brand hover:decoration-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              {h.systemsLink}
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5">
                ↓
              </span>
            </a>
          </div>
        </div>

        <SystemsPanel systems={h.systems} locale={locale} />
      </div>

      <div className="relative mx-auto mt-20 max-w-7xl px-4 pb-12 sm:mt-24 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-baseline sm:gap-8">
          <p className="shrink-0 font-mono text-xs uppercase tracking-[0.18em] text-white/50">{h.industriesLabel}</p>
          <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-white/70">
            {h.industries.map((label, i) => (
              <li key={label} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden="true" className="text-brand/60">
                    /
                  </span>
                )}
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
