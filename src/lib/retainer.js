/**
 * Datos comerciales de los planes de suscripción: viven en src/i18n/{es,en}.json (retainer.items).
 * Aquí solo se derivan los textos que dependen de ellos, para que el precio mostrado y el precio
 * del mensaje de WhatsApp salgan siempre de la misma fuente.
 */

/** "Desde S/ 6,940" · "S/ 4,490 + IGV" · "S/ 1,740": precio sin periodo, para mensajes. */
export function planPriceText({ qualifier, amount, tax }) {
  return [qualifier?.toLowerCase(), amount, tax].filter(Boolean).join(" ");
}

/** Mensaje de WhatsApp del plan: rellena {price} de la plantilla del diccionario. */
export function planWhatsappMessage(plan) {
  return plan.whatsappMessage.replace("{price}", planPriceText(plan.price));
}
