import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { evaluate, scoreLevel, buildMessage, PAIN_TO_SOLUTION, MAX_SOLUTIONS, MAX_PRODUCTS } from "./diagnostico.mjs";

const load = (f) => JSON.parse(readFileSync(new URL(`../i18n/${f}`, import.meta.url), "utf8"));
const solutions = load("es.soluciones.json").soluciones.items;
const products = load("es.productos.json").productos.items.map((p) => p.slug);

test("cada dolor apunta a una solución que existe", () => {
  const slugs = new Set(solutions.map((s) => s.slug));
  for (const slug of Object.values(PAIN_TO_SOLUTION)) assert.ok(slugs.has(slug), slug);
});

test("las opciones de dolor del cuestionario tienen regla, en ambos idiomas", () => {
  for (const f of ["es.diagnostico.json", "en.diagnostico.json"]) {
    const pains = load(f).diagnostico.questions.find((q) => q.id === "pains");
    for (const o of pains.options) assert.ok(o.value in PAIN_TO_SOLUTION, `${f}: ${o.value}`);
  }
});

test("nivel inicial: papel, sin visibilidad, muchas horas repetitivas", () => {
  assert.equal(scoreLevel({ tools: ["paper", "whatsapp"], visibility: "no", repetitive: "high" }), "initial");
});

test("nivel avanzado: ERP y sistema propio con indicadores a la vista", () => {
  assert.equal(scoreLevel({ tools: ["erp", "custom"], visibility: "yes", repetitive: "low" }), "advanced");
});

test("nivel intermedio", () => {
  assert.equal(scoreLevel({ tools: ["excel", "erp"], visibility: "no", repetitive: "mid" }), "intermediate");
});

test("prioriza los dolores elegidos y respeta los límites", () => {
  const r = evaluate(
    { sector: "business", tools: ["excel"], pains: ["collections", "quotes", "orders", "customers", "integration"], visibility: "no", repetitive: "high" },
    solutions
  );
  assert.equal(r.solutions[0], "vender-mas"); // dos dolores votan por ella
  assert.ok(r.solutions.length <= MAX_SOLUTIONS);
  assert.ok(r.products.length <= MAX_PRODUCTS);
  for (const p of r.products) assert.ok(products.includes(p), p);
  assert.equal(new Set(r.products).size, r.products.length);
});

test("sin respuestas útiles no inventa oportunidades", () => {
  const r = evaluate({ sector: "startup", tools: ["erp"], pains: [], visibility: "yes", repetitive: "low" }, solutions);
  assert.deepEqual(r.solutions, []);
  assert.deepEqual(r.products, []);
});

test("marca el sector público", () => {
  assert.equal(evaluate({ sector: "public", pains: [] }, solutions).isPublic, true);
});

test("el mensaje incluye respuestas y nivel, sin campos vacíos", () => {
  const d = load("es.diagnostico.json").diagnostico;
  const msg = buildMessage({
    intro: d.result.messageIntro,
    levelLabel: d.result.messageLevel,
    levelTitle: d.result.levels.initial.title,
    questions: d.questions,
    answers: { sector: "business", tools: ["excel", "paper"] },
  });
  assert.match(msg, /Empresa privada/);
  assert.match(msg, /Excel u hojas de cálculo, Papel o archivos sueltos/);
  assert.match(msg, /Inicial$/);
  assert.doesNotMatch(msg, /undefined/);
});
