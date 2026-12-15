import es from "./es.json";
import esSoluciones from "./es.soluciones.json";
import esGovtech from "./es.govtech.json";
import esProductos from "./es.productos.json";
import esNosotros from "./es.nosotros.json";
import esDiagnostico from "./es.diagnostico.json";
import esPrivacidad from "./es.privacidad.json";
import en from "./en.json";
import enSoluciones from "./en.soluciones.json";
import enGovtech from "./en.govtech.json";
import enProductos from "./en.productos.json";
import enNosotros from "./en.nosotros.json";
import enDiagnostico from "./en.diagnostico.json";
import enPrivacidad from "./en.privacidad.json";

// Cada página tiene su archivo de textos; aquí se combinan por idioma.
// Las claves de primer nivel no pueden repetirse entre archivos (lo verifica `npm run check:i18n`).
export const sources = {
  es: [es, esSoluciones, esGovtech, esProductos, esNosotros, esDiagnostico, esPrivacidad],
  en: [en, enSoluciones, enGovtech, enProductos, enNosotros, enDiagnostico, enPrivacidad],
};

const dictionaries = {
  es: Object.assign({}, ...sources.es),
  en: Object.assign({}, ...sources.en),
};

export const locales = ["es", "en"];

export function getDictionary(locale) {
  return dictionaries[locale] ?? dictionaries.es;
}
