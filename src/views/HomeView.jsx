import { getDictionary } from "@/i18n";
import PageShell from "@/components/PageShell";
import Hero from "@/components/Hero";
import Lineas from "@/components/home/Lineas";
import Problemas from "@/components/home/Problemas";
import Proceso from "@/components/home/Proceso";
import Diferencial from "@/components/home/Diferencial";
import Casos from "@/components/Casos";
import GovtechProductos from "@/components/home/GovtechProductos";
import Retainer from "@/components/Retainer";
import Cierre from "@/components/Cierre";

export default function HomeView({ locale }) {
  const copy = getDictionary(locale);
  return (
    <PageShell locale={locale}>
      <Hero copy={copy} locale={locale} />
      <Lineas copy={copy} locale={locale} />
      <Problemas copy={copy} locale={locale} />
      <Proceso copy={copy} />
      <Diferencial copy={copy} />
      <Casos copy={copy} locale={locale} />
      <GovtechProductos copy={copy} locale={locale} />
      <Retainer copy={copy} />
      <Cierre copy={copy} />
    </PageShell>
  );
}
