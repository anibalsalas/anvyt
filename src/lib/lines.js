/**
 * Líneas de negocio de anvynt y su estado comercial.
 *
 * `sales` indica si la línea puede ofrecerse y prospectarse hoy. GovTech está en `false` mientras el fundador
 * sea servidor público (ver docs/estrategia/normativa-servidor-cas.md): la página presenta capacidades y metodología,
 * pero no ofrece propuestas. Cuando el dictamen legal lo permita, basta con cambiar este valor.
 */
export const LINES = {
  business: { path: "soluciones", sales: true },
  govtech: { path: "govtech", sales: false },
  products: { path: "productos", sales: true },
};

/** Estados permitidos de un producto. Ningún producto se muestra sin estado. */
export const PRODUCT_STATUSES = ["available", "in-development", "early-access", "evaluation"];
