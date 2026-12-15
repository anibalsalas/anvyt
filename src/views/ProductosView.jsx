import Link from "next/link";
import { getDictionary } from "@/i18n";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import StatusBadge from "@/components/ui/StatusBadge";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { localePath } from "@/lib/routes";
import { LINES } from "@/lib/lines";
import { getProductos, navLabel, productoPath } from "@/lib/content";

function ProductCard({ prod, p, locale, large = false }) {
  return (
    <Link
      href={productoPath(locale, prod.slug)}
      className={`group flex h-full flex-col rounded-2xl border border-carbon/10 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-deep/30 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-deep ${
        large ? "p-7 sm:p-8" : "p-6"
      }`}
    >
      <span className="flex flex-wrap items-center justify-between gap-3">
        <span className={`font-display font-bold text-carbon ${large ? "text-2xl" : "text-xl"}`}>{prod.name}</span>
        <StatusBadge status={prod.status} label={p.statuses[prod.status]} />
      </span>
      <span className="mt-3 block font-semibold text-carbon/85">{prod.tagline}</span>
      <span className="mt-2 block flex-1 text-sm leading-relaxed text-carbon/70">{prod.problem}</span>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-deep">
        {p.detailLink}
        <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

export default function ProductosView({ locale }) {
  const copy = getDictionary(locale);
  const p = copy.productos;
  const items = getProductos(locale);
  const featured = items.filter((x) => x.featured);
  const rest = items.filter((x) => !x.featured);

  return (
    <PageShell locale={locale} path={LINES.products.path}>
      <PageHero
        breadcrumb={{ label: p.breadcrumbLabel, items: [{ label: p.breadcrumbHome, href: localePath(locale) }, { label: navLabel(copy, LINES.products.path) }] }}
        title={p.title}
        intro={p.intro}
      >
        <p className="max-w-2xl border-l-2 border-brand/60 pl-4 text-sm leading-relaxed text-white/75">{p.honesty}</p>
      </PageHero>

      <Section>
        <ul className="grid gap-4 lg:grid-cols-3">
          {featured.map((prod) => (
            <li key={prod.slug}>
              <ProductCard prod={prod} p={p} locale={locale} large />
            </li>
          ))}
        </ul>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {rest.map((prod) => (
            <li key={prod.slug}>
              <ProductCard prod={prod} p={p} locale={locale} />
            </li>
          ))}
        </ul>
      </Section>
    </PageShell>
  );
}
