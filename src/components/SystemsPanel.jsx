import Link from "next/link";

/**
 * Panel del hero: sistemas construidos, cada uno enlaza a su caso.
 * Sin nombres de instituciones: el detalle vive en la página del caso.
 * Las filas entran escalonadas una sola vez; con "reducir movimiento" aparecen fijas.
 */
export default function SystemsPanel({ systems, locale }) {
  const casosPath = locale === "es" ? "/casos/" : "/en/casos/";
  const total = String(systems.items.length).padStart(2, "0");

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink/70 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] backdrop-blur-sm">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/70 to-transparent" />

      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
        <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-white/70">{systems.title}</h2>
        <span aria-hidden="true" className="font-mono text-xs text-white/40">
          {total}
        </span>
      </div>

      <ol>
        {systems.items.map((item, i) => (
          <li
            key={item.slug}
            className="animate-rise border-b border-white/10 last:border-b-0 motion-reduce:animate-none"
            style={{ animationDelay: `${250 + i * 140}ms` }}
          >
            <Link
              href={`${casosPath}${item.slug}`}
              className="group grid grid-cols-[auto_1fr_auto] items-start gap-x-4 px-5 py-5 transition-colors hover:bg-white/[0.04] focus-visible:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand sm:gap-x-5 sm:px-6 sm:py-6"
            >
              <span className="pt-1.5 font-mono text-xs text-brand">{String(i + 1).padStart(2, "0")}</span>

              <span className="min-w-0">
                <span className="block font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {item.name}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-white/65">{item.summary}</span>
                <span className="mt-3 inline-flex items-center rounded-full border border-brand/30 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-accent-light">
                  {item.scope}
                </span>
              </span>

              <span className="flex items-center gap-2 pt-1.5 font-mono text-xs text-white/50 transition-colors group-hover:text-brand group-focus-visible:text-brand">
                <span className="hidden sm:inline">{systems.viewCase}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
