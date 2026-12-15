import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

/** Enlace secundario con flecha. `dark` para fondos oscuros. */
export default function TextLink({ href, children, dark = false, className = "" }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 py-2 font-semibold underline decoration-1 underline-offset-[6px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${
        dark
          ? "text-white/85 decoration-white/30 hover:text-brand hover:decoration-brand focus-visible:outline-brand"
          : "text-accent-deep decoration-accent-deep/30 hover:decoration-accent-deep focus-visible:outline-accent-deep"
      } ${className}`}
    >
      {children}
      <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}
