import Link from "next/link";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { LINES } from "@/lib/lines";
import { localePath } from "@/lib/routes";

/** Las tres líneas de anvynt. La ruta de cada una sale de LINES (src/lib/lines.js). */
export default function Lineas({ copy, locale }) {
  const l = copy.lineas;
  return (
    <Section id="lineas" labelledBy="lineas-title">
      <SectionHeader id="lineas-title" title={l.title} intro={l.intro} />
      <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-carbon/10 bg-carbon/10 md:grid-cols-3">
        {l.items.map((item) => (
          <li key={item.key} className="bg-white">
            <Link
              href={localePath(locale, LINES[item.key].path)}
              className="group flex h-full flex-col p-7 transition-colors hover:bg-mist focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-deep sm:p-8"
            >
              <h3 className="font-display text-2xl font-bold text-carbon">{item.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-carbon/75">{item.text}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold text-accent-deep">
                {item.link}
                <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
