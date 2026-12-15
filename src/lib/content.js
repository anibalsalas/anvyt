import { getDictionary } from "@/i18n";
import { LINES, PRODUCT_STATUSES } from "@/lib/lines";
import { localePath } from "@/lib/routes";

/*
 * Acceso al contenido por idioma. Las páginas no recorren el diccionario por su cuenta:
 * así, si cambia la forma del contenido, se ajusta aquí y no en cada ruta.
 */

export function getSoluciones(locale) {
  return getDictionary(locale).soluciones.items;
}

export function getSolucion(locale, slug) {
  return getSoluciones(locale).find((item) => item.slug === slug) ?? null;
}

export function getProductos(locale) {
  const items = getDictionary(locale).productos.items;
  for (const p of items) {
    if (!PRODUCT_STATUSES.includes(p.status)) {
      throw new Error(`Producto "${p.slug}" con estado inválido "${p.status}" (ver PRODUCT_STATUSES).`);
    }
  }
  return items;
}

export function getProducto(locale, slug) {
  return getProductos(locale).find((item) => item.slug === slug) ?? null;
}

export const solucionPath = (locale, slug) => localePath(locale, `${LINES.business.path}/${slug}`);
export const productoPath = (locale, slug) => localePath(locale, `${LINES.products.path}/${slug}`);

/** Slugs para generateStaticParams (iguales en ambos idiomas). */
export const solucionSlugs = () => getSoluciones("es").map(({ slug }) => ({ slug }));
export const productoSlugs = () => getProductos("es").map(({ slug }) => ({ slug }));

/** Etiqueta de la navegación para una ruta (para migas de pan), desde copy.nav.links. */
export function navLabel(copy, path) {
  return copy.nav.links.find((link) => link.href === path)?.label ?? path;
}
