import { whatsappLink } from "@/lib/whatsapp";
import WhatsAppIcon from "@/components/WhatsAppIcon";

/** Cierre de la home: misma atmósfera que el hero, una sola acción. */
export default function Cierre({ copy }) {
  const c = copy.cierre;

  return (
    <section id="contacto" className="relative overflow-hidden bg-navy px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_100%,rgba(0,216,222,0.14),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-[0.08] [mask-image:linear-gradient(0deg,#000,transparent_80%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
            {c.title}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{c.text}</p>

          <a
            href={whatsappLink(c.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-12 items-center gap-3 rounded-full bg-whatsapp px-7 py-3.5 text-base font-semibold text-ink transition-colors duration-200 hover:bg-[#4be08a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {c.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
