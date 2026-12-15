import Breadcrumb from "@/components/ui/Breadcrumb";

/** Cabecera oscura de las páginas internas: ruta, título (h1), entrada y acciones opcionales. */
export default function PageHero({ breadcrumb, title, intro, children }) {
  return (
    <section className="relative overflow-hidden bg-navy px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-40 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_10%,rgba(0,216,222,0.10),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-[0.08] [mask-image:linear-gradient(180deg,#000,transparent_90%)]" />
      <div className="relative mx-auto max-w-7xl">
        {breadcrumb && <Breadcrumb {...breadcrumb} />}
        <h1 className="mt-8 max-w-4xl text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        {intro && <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/75">{intro}</p>}
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
