import { getDictionary } from "@/i18n";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Nosotros from "@/components/Nosotros";
import Casos from "@/components/Casos";
import Planes from "@/components/Planes";
import DatosIA from "@/components/DatosIA";
import Retainer from "@/components/Retainer";
import Cierre from "@/components/Cierre";
import Footer from "@/components/Footer";

export default function Home() {
  const copy = getDictionary("es");

  return (
    <>
      <Nav copy={copy} locale="es" otherLocaleHref="/en/" />
      <main id="contenido">
        <Hero copy={copy} locale="es" />
        <Casos copy={copy} locale="es" />
        <Nosotros copy={copy} />
        <DatosIA copy={copy} />
        <Planes copy={copy} />
        <Retainer copy={copy} />
        <Cierre copy={copy} />
      </main>
      <Footer copy={copy} locale="es" />
    </>
  );
}
