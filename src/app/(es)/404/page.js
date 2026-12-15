import Link from "next/link";
import { getDictionary } from "@/i18n";

const copy = getDictionary("es");
const t = copy.notFound;

export const metadata = {
  title: `${t.title} | ${copy.nav.brand}`,
  robots: { index: false, follow: false },
};

export default function NotFoundPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink px-4 text-center">
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-20" />
      <div className="relative max-w-md">
        <p className="font-mono text-sm text-brand">{t.eyebrow}</p>
        <h1 className="mt-4 font-display text-3xl font-bold text-white">{t.title}</h1>
        <p className="mt-3 text-white/75">{t.text}</p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-12 items-center rounded-full border border-white/30 px-8 py-3 font-semibold text-white transition-colors hover:border-brand hover:text-brand"
        >
          {t.cta}
        </Link>
      </div>
    </main>
  );
}
