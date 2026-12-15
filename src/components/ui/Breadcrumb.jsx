import Link from "next/link";

/** Ruta de navegación sobre fondo oscuro. El último elemento es la página actual. */
export default function Breadcrumb({ label, items }) {
  return (
    <nav aria-label={label} className="text-sm text-white/65">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2">
              {i > 0 && (
                <span aria-hidden="true" className="text-white/35">
                  /
                </span>
              )}
              {last || !item.href ? (
                <span aria-current={last ? "page" : undefined} className="text-white/90">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="underline-offset-4 transition-colors hover:text-brand hover:underline">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
