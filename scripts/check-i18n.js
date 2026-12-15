/**
 * Verifica la paridad de los diccionarios ES/EN (npm run check:i18n):
 * misma estructura, mismos identificadores (slug, href, status...), mismos placeholders,
 * sin claves de primer nivel duplicadas entre archivos.
 */
const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "src", "i18n");
// Cada es*.json debe tener su en*.json con la misma estructura (ver regla i18n en CLAUDE.md).
const pairs = fs
  .readdirSync(dir)
  .filter((f) => /^es(\.[a-z-]+)?\.json$/.test(f))
  .map((f) => f.slice(2, -5));
const ID_KEYS = new Set(["slug", "key", "href", "id", "value", "status", "type", "featured"]);
// arrays whose string items are identifiers
const ID_ARRAYS = new Set(["products", "solutions"]);
// maps whose keys are identifiers (keys compared anyway by structure)
const PLACEHOLDER = /\{[a-zA-Z]+\}/g;
let total = 0;
const t = v => Array.isArray(v) ? "array" : v === null ? "null" : typeof v;
function cmp(a, b, p, file, parentKey) {
  const err = m => { total++; console.log(`[${file}] ${p || "(root)"}: ${m}`); };
  if (t(a) !== t(b)) return err(`type ${t(a)} vs ${t(b)}`);
  if (Array.isArray(a)) {
    if (a.length !== b.length) err(`array length ${a.length} vs ${b.length}`);
    for (let i = 0; i < Math.min(a.length, b.length); i++) {
      if (ID_ARRAYS.has(parentKey) && a[i] !== b[i]) err(`id item [${i}] "${a[i]}" vs "${b[i]}"`);
      cmp(a[i], b[i], `${p}[${i}]`, file, parentKey);
    }
    return;
  }
  if (t(a) === "object") {
    const ka = Object.keys(a), kb = Object.keys(b);
    for (const k of ka) if (!(k in b)) err(`missing key in EN: ${k}`);
    for (const k of kb) if (!(k in a)) err(`extra key in EN: ${k}`);
    if (ka.join() !== kb.join() && ka.length === kb.length && ka.every(k => k in b)) err(`key order differs`);
    for (const k of ka) if (k in b) {
      if (ID_KEYS.has(k) && a[k] !== b[k]) err(`identifier ${k} "${a[k]}" vs "${b[k]}"`);
      cmp(a[k], b[k], p ? `${p}.${k}` : k, file, k);
    }
    return;
  }
  if (typeof a === "string") {
    const pa = (a.match(PLACEHOLDER) || []).sort().join(), pb = (b.match(PLACEHOLDER) || []).sort().join();
    if (pa !== pb) err(`placeholders [${pa}] vs [${pb}]`);
    if (b.trim() === "") err("empty EN string");
  }
}
const enTop = new Map();
const esTop = new Map();
for (const s of pairs) {
  const fe = `es${s}.json`, fn = `en${s}.json`;
  const raw = fs.readFileSync(path.join(dir, fn), "utf8");
  if (raw.charCodeAt(0) === 0xfeff) { total++; console.log(`[${fn}] has BOM`); }
  if (!raw.endsWith("\n")) { total++; console.log(`[${fn}] no trailing newline`); }
  const es = JSON.parse(fs.readFileSync(path.join(dir, fe), "utf8"));
  const en = JSON.parse(raw);
  // Los archivos se fusionan con Object.assign: una clave de primer nivel repetida se pisaría en silencio.
  for (const k of Object.keys(es)) { if (esTop.has(k)) { total++; console.log(`dup top-level ${k} in ${fe} and ${esTop.get(k)}`); } esTop.set(k, fe); }
  for (const k of Object.keys(en)) { if (enTop.has(k)) { total++; console.log(`dup top-level ${k}`); } enTop.set(k, fn); }
  cmp(es, en, "", `${fe} / ${fn}`, null);
  console.log(`checked ${fe} <-> ${fn}`);
}
console.log(`\nTotal mismatches: ${total}`);
process.exit(total ? 1 : 0);
