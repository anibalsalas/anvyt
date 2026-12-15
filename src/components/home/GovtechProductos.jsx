import Link from "next/link";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import StatusBadge from "@/components/ui/StatusBadge";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { LINES } from "@/lib/lines";
import { localePath } from "@/lib/routes";
import { getProductos, productoPath } from "@/lib/content";

const PANEL = "flex flex-col rounded-2xl bg-white p-7 text-carbon sm:p-8";
const LINK =
  "group mt-8 inline-flex items-center gap-2 self-start font-semibold text-accent-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-deep";

/**
 * GovTech y Productos en la home: qué ofrece cada línea y en qué estado está.
 * GovTech muestra sus familias con estado y el aviso de disponibilidad (LINES.govtech.sales);
 * Productos muestra los destacados con su estado. Los textos salen de copy.govtech y copy.productos.
 */
export default function GovtechProductos({ copy, locale }) {
  const e = copy.ecosistema;
  const g = copy.govtech;
  const p = copy.productos;
  const productos = getProductos(locale);
  const destacados = productos.filter((prod) => prod.featured);

  return (
    <Section id="govtech-productos" tone="dark" labelledBy="govtech-productos-title">
      <SectionHeader id="govtech-productos-title" title={e.title} intro={e.intro} dark />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <article className={PANEL} aria-labelledby="home-govtech-title">
          <h3 id="home-govtech-title" className="font-display text-2xl font-bold">
            {e.govtech.title}
          </h3>
          <p className="mt-3 leading-relaxed text-carbon/75">{e.govtech.text}</p>

          {!LINES.govtech.sales && (
            <p className="mt-5 rounded-xl border border-carbon/10 bg-mist px-4 py-3 text-sm text-carbon/80">
              <span className="font-semibold text-carbon">{g.availabilityTitle}. </span>
              {g.availabilityText}
            </p>
          )}

          <ul className="mt-6 divide-y divide-carbon/10 border-y border-carbon/10">
            {g.families.items.map((fam) => (
              <li key={fam.slug} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 py-3">
                <span className="font-medium">{fam.title}</span>
                <StatusBadge status={fam.status} label={g.families.statusLabels[fam.status]} />
              </li>
            ))}
          </ul>

          <Link href={localePath(locale, LINES.govtech.path)} className={`${LINK} mt-auto pt-8`}>
            {e.govtech.link}
            <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none" />
          </Link>
        </article>

        <article className={PANEL} aria-labelledby="home-productos-title">
          <h3 id="home-productos-title" className="font-display text-2xl font-bold">
            {e.productos.title}
          </h3>
          <p className="mt-3 leading-relaxed text-carbon/75">{e.productos.text}</p>

          <ul className="mt-6 grid gap-3">
            {destacados.map((prod) => (
              <li key={prod.slug}>
                <Link
                  href={productoPath(locale, prod.slug)}
                  className="group flex items-start justify-between gap-4 rounded-xl border border-carbon/10 p-4 transition-colors duration-200 hover:border-accent-deep/40 hover:bg-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-deep"
                >
                  <span>
                    <span className="block font-display font-bold">{prod.name}</span>
                    <span className="mt-1 block text-sm text-carbon/75">{prod.tagline}</span>
                  </span>
                  <StatusBadge status={prod.status} label={p.statuses[prod.status]} className="mt-0.5 shrink-0" />
                </Link>
              </li>
            ))}
          </ul>

          <Link href={localePath(locale, LINES.products.path)} className={`${LINK} mt-auto pt-8`}>
            {e.productos.link.replace("{count}", productos.length)}
            <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none" />
          </Link>
        </article>
      </div>
    </Section>
  );
}
