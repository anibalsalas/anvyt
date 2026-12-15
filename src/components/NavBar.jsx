"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localePath } from "@/lib/routes";
import LangSwitch from "@/components/LangSwitch";
import WhatsAppCTA from "@/components/WhatsAppCTA";

/** Parte interactiva de la navegación. Recibe solo los textos que usa (ver Nav.jsx). */
export default function NavBar({ nav, whatsappMessage, newTabHint, locale, otherLocaleHref }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef(null);
  const pathname = usePathname() ?? "";

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e) {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const homeHref = localePath(locale);
  // Activo si la ruta actual es la del enlace o una página hija (p. ej. /soluciones/vender-mas).
  const isActive = (href) => {
    const target = localePath(locale, href).replace(/\/$/, "");
    const current = pathname.replace(/\/$/, "");
    return current === target || current.startsWith(`${target}/`);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out ${
        scrolled ? "bg-ink shadow-lg shadow-black/30" : "bg-ink/80 backdrop-blur-md"
      }`}
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-10 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
      >
        {nav.skipLink}
      </a>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent" />
      <nav
        aria-label={nav.mainLabel}
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 ease-out sm:px-6 lg:px-8 ${
          scrolled ? "py-2" : "py-3"
        }`}
      >
        <Link href={homeHref} className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Image
            src="/brand/logo.webp"
            alt={nav.brand}
            width={640}
            height={126}
            priority
            className={`w-auto transition-all duration-300 ease-out ${scrolled ? "h-6" : "h-8"}`}
          />
        </Link>

        <div className="flex items-center gap-2 md:hidden">
          <LangSwitch locale={locale} href={otherLocaleHref} label={nav.langLabel} listLabel={nav.langListLabel} />
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={nav.menuLabel}
            aria-expanded={open}
            aria-controls="menu-movil"
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="block h-0.5 w-6 bg-white" />
            <span className="block h-0.5 w-6 bg-white" />
            <span className="block h-0.5 w-6 bg-white" />
          </button>
        </div>

        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          <ul className="flex items-center gap-5 font-display text-sm tracking-wide lg:gap-7">
            {nav.links.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={localePath(locale, link.href)}
                    aria-current={active ? "page" : undefined}
                    className={`relative inline-flex whitespace-nowrap py-2 transition-colors hover:text-brand ${active ? "text-brand" : "text-white/80"}`}
                  >
                    {link.label}
                    {active && <span aria-hidden="true" className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-brand" />}
                  </Link>
                </li>
              );
            })}
          </ul>
          <LangSwitch locale={locale} href={otherLocaleHref} label={nav.langLabel} listLabel={nav.langListLabel} />
          {/* En tablet la barra no da para el CTA: queda el botón flotante. */}
          <div className="hidden lg:block">
            <WhatsAppCTA size="sm" label={nav.cta} message={whatsappMessage} hint={newTabHint} track="nav" />
          </div>
        </div>
      </nav>

      {open && (
        <div id="menu-movil" className="md:hidden border-t border-white/10 bg-ink px-4 pb-4">
          <ul className="flex flex-col gap-1 pt-3 font-display text-base">
            {nav.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={localePath(locale, link.href)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className="flex py-3 text-white/80 transition-colors hover:text-brand aria-[current=page]:text-brand"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <WhatsAppCTA size="md" label={nav.cta} message={whatsappMessage} hint={newTabHint} track="nav-mobile" className="mt-4 w-full" />
        </div>
      )}
    </header>
  );
}
