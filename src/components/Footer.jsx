import Image from "next/image";
import Link from "next/link";
import { whatsappLink } from "@/lib/whatsapp";
import { localePath } from "@/lib/routes";

export default function Footer({ copy, locale }) {
  const year = new Date().getFullYear();
  const f = copy.footer;

  return (
    <footer className="relative overflow-hidden bg-ink px-4 pb-28 pt-16 text-white sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-30" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href={localePath(locale)} className="inline-block">
              <Image src="/brand/logo.webp" alt={copy.nav.brand} width={640} height={126} className="h-9 w-auto" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">{copy.meta.description}</p>
          </div>
          <nav aria-label={f.linesLabel}>
            <p className="font-display text-sm font-semibold text-white">{f.linesLabel}</p>
            <ul className="mt-3 space-y-1 text-sm">
              {copy.nav.links.map((link) => (
                <li key={link.href}>
                  <Link href={localePath(locale, link.href)} className="inline-flex py-1.5 text-white/70 transition-colors hover:text-brand">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={f.moreLabel}>
            <p className="font-display text-sm font-semibold text-white">{f.moreLabel}</p>
            <ul className="mt-3 space-y-1 text-sm">
              {f.links.map((link) => (
                <li key={link.href}>
                  <Link href={localePath(locale, link.href)} className="inline-flex py-1.5 text-white/70 transition-colors hover:text-brand">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={whatsappLink(copy.whatsapp.defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="footer"
                  className="inline-flex py-1.5 text-white/70 transition-colors hover:text-brand"
                >
                  {copy.nav.cta}
                  <span className="sr-only"> {copy.whatsapp.newTabHint}</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row">
          <span>{f.text.replace("{year}", String(year))}</span>
          <span>{f.location}</span>
        </div>
      </div>
    </footer>
  );
}
