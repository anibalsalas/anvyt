import WhatsAppCTA from "@/components/WhatsAppCTA";
import TextLink from "@/components/ui/TextLink";
import InteropDiagram from "@/components/home/InteropDiagram";
import HeroMotion from "@/components/motion/HeroMotion";
import { localePath } from "@/lib/routes";

export default function Hero({ copy, locale }) {
  const h = copy.hero;

  return (
    <section id="inicio" className="relative overflow-hidden bg-navy pb-20 pt-32 sm:pb-24 sm:pt-40">
      {/* fondo: un solo resplandor cian y cuadrícula técnica que se desvanece */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_25%,rgba(0,216,222,0.12),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-[0.08] [mask-image:linear-gradient(180deg,#000,transparent_85%)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8">
        <div>
          <h1 className="text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl xl:text-[3.5rem]">
            {h.title} <span className="text-brand">{h.titleHighlight}</span>
          </h1>

          <p className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-white/75 sm:text-lg sm:leading-8">{h.subtitle}</p>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <WhatsAppCTA size="lg" label={h.cta} message={h.whatsappMessage} hint={copy.whatsapp.newTabHint} track="hero" />
            <TextLink href={localePath(locale, "diagnostico")} dark>
              {h.diagnosticoLink}
            </TextLink>
          </div>
        </div>

        <HeroMotion>
          <InteropDiagram diagram={h.diagram} />
        </HeroMotion>
      </div>
    </section>
  );
}
