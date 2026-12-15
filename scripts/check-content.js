/**
 * Reglas de contenido (npm run check:content). Falla si:
 * - la home menciona instituciones (la trayectoria se detalla solo en /casos/*);
 * - aparece "Caso anvynt" o "anvynt case" (los sistemas son trayectoria del fundador, no casos de anvynt);
 * - un producto no tiene un estado válido;
 * - hay precios en dólares;
 * - un archivo de src/ escribe a mano un glifo de flecha (usar ArrowIcon).
 * Requiere `npm run build` previo para revisar el HTML de out/.
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const i18n = path.join(root, "src", "i18n");
const errors = [];
const read = (f) => fs.readFileSync(f, "utf8");

// Nombres que no deben aparecer en la home (ES ni EN).
const INSTITUTIONS = [/INDECI/i, /Defensor[ií]a/i, /Ombudsman/i, /Ministerio/i, /Ministry/i, /Defensa Civil/i, /Ej[eé]rcito/i, /\bArmy\b/i];
const PRODUCT_STATUSES = ["available", "in-development", "early-access", "evaluation"];

for (const page of ["index.html", "en.html", path.join("en", "index.html")]) {
  const f = path.join(root, "out", page);
  if (!fs.existsSync(f)) continue;
  const html = read(f);
  for (const re of INSTITUTIONS) if (re.test(html)) errors.push(`out/${page}: menciona una institución (${re})`);
}
if (!fs.existsSync(path.join(root, "out", "index.html"))) errors.push("out/index.html no existe: ejecutar npm run build antes");

for (const file of fs.readdirSync(i18n).filter((f) => f.endsWith(".json"))) {
  const text = read(path.join(i18n, file));
  if (/Caso anvynt|anvynt case/i.test(text)) errors.push(`${file}: contiene "Caso anvynt"`);
  if (/US\$|USD|\$\s?\d/.test(text)) errors.push(`${file}: precio en dólares`);
  const json = JSON.parse(text);
  for (const p of json.productos?.items ?? []) {
    if (!PRODUCT_STATUSES.includes(p.status)) errors.push(`${file}: producto ${p.slug} sin estado válido (${p.status})`);
  }
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(f);
    else if (/\.(jsx?|mjs)$/.test(entry.name) && /[→↓←]/.test(read(f))) errors.push(`${path.relative(root, f)}: glifo de flecha; usar ArrowIcon`);
  }
}
walk(path.join(root, "src"));

if (errors.length) {
  console.error(errors.map((e) => `✖ ${e}`).join("\n"));
  process.exit(1);
}
console.log("✔ check:content sin observaciones");
