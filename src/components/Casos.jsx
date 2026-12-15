import Link from "next/link";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { localePath } from "@/lib/routes";

/**
 * Trayectoria del fundador. Sin nombres de institución en la portada: el detalle vive en la página
 * de cada sistema. Son experiencia profesional, no contratos de anvynt (lo dice `casos.text`).
 */
export default function Casos({ copy, locale }) {
  const c = copy.casos;
  return (
    <Section id="trayectoria" tone="mist" labelledBy="trayectoria-title">
      <SectionHeader id="trayectoria-title" title={c.title} intro={c.text} />
      <ul className="mt-12 grid gap-6 lg:grid-cols-3">
        {c.items.map((caso) => (
          <li key={caso.slug}>
            <Link
              href={localePath(locale, `casos/${caso.slug}`)}
              className="group flex h-full flex-col rounded-2xl border border-carbon/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-deep/30 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-deep"
            >
              <h3 className="font-display text-2xl font-bold tracking-tight text-carbon">{caso.system}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-carbon/75">{caso.result}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-deep">
                {c.verCasoLabel}
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
