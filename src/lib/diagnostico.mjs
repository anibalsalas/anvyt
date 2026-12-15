/**
 * Reglas del diagnóstico (sin IA, sin servidor): de las respuestas salen un nivel orientativo,
 * las soluciones a revisar y los productos relacionados. Funciones puras: se prueban con
 * `node --test` (ver diagnostico.test.mjs). Los textos viven en src/i18n/*.diagnostico.json.
 */

// Peso de cada respuesta en el nivel de digitalización.
const TOOL_SCORE = { erp: 2, custom: 2, excel: 1, whatsapp: 0, paper: -1 };
const VISIBILITY_SCORE = { yes: 2, partial: 1, no: 0 };
const REPETITIVE_SCORE = { low: 1, mid: 0, high: -1 };

// Qué solución atiende cada dolor (slugs de soluciones).
export const PAIN_TO_SOLUTION = {
  quotes: "vender-mas",
  orders: "vender-mas",
  collections: "mejorar-cobranzas",
  documents: "ahorrar-tiempo",
  reports: "controlar-mi-negocio",
  customers: "atender-mejor",
  integration: "modernizar-procesos",
};

export const MAX_SOLUTIONS = 3;
export const MAX_PRODUCTS = 4;

export function scoreLevel(answers) {
  const tools = answers.tools ?? [];
  let score = tools.reduce((sum, t) => sum + (TOOL_SCORE[t] ?? 0), 0);
  score += VISIBILITY_SCORE[answers.visibility] ?? 0;
  score += REPETITIVE_SCORE[answers.repetitive] ?? 0;
  if (score <= 1) return "initial";
  if (score <= 3) return "intermediate";
  return "advanced";
}

/**
 * @param answers { sector, size, tools[], pains[], visibility, repetitive }
 * @param solutions [{ slug, products[] }] catálogo de soluciones (del diccionario)
 */
export function evaluate(answers, solutions) {
  const votes = new Map();
  const vote = (slug, weight = 1) => votes.set(slug, (votes.get(slug) ?? 0) + weight);

  for (const pain of answers.pains ?? []) {
    if (PAIN_TO_SOLUTION[pain]) vote(PAIN_TO_SOLUTION[pain], 2);
  }
  if (answers.visibility === "no" || answers.visibility === "partial") vote("controlar-mi-negocio");
  if (answers.repetitive === "high" || answers.repetitive === "mid") vote("ahorrar-tiempo");
  if ((answers.tools ?? []).includes("paper")) vote("modernizar-procesos");

  const known = new Set(solutions.map((s) => s.slug));
  const order = solutions.map((s) => s.slug);
  const ranked = [...votes.entries()]
    .filter(([slug]) => known.has(slug))
    // más votos primero; a igualdad, el orden del catálogo
    .sort((a, b) => b[1] - a[1] || order.indexOf(a[0]) - order.indexOf(b[0]))
    .slice(0, MAX_SOLUTIONS)
    .map(([slug]) => slug);

  const products = [];
  for (const slug of ranked) {
    for (const p of solutions.find((s) => s.slug === slug).products) {
      if (!products.includes(p) && products.length < MAX_PRODUCTS) products.push(p);
    }
  }

  return {
    level: scoreLevel(answers),
    solutions: ranked,
    products,
    isPublic: answers.sector === "public",
  };
}

/** Texto para WhatsApp: pregunta y respuestas elegidas, más el nivel. Sin datos personales. */
export function buildMessage({ intro, levelLabel, levelTitle, questions, answers }) {
  const lines = [intro];
  for (const q of questions) {
    const value = answers[q.id];
    const values = Array.isArray(value) ? value : value ? [value] : [];
    const labels = values.map((v) => q.options.find((o) => o.value === v)?.label).filter(Boolean);
    if (labels.length) lines.push(`- ${q.title} ${labels.join(", ")}`);
  }
  lines.push(`${levelLabel}: ${levelTitle}`);
  return lines.join("\n");
}
