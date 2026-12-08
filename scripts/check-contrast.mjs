// Contraste WCAG des paires de tokens, lus dans src/index.css.
// Usage : node scripts/check-contrast.mjs [--md]   (sortie 1 si une paire autorisée échoue)
import fs from "node:fs";

const css = fs.readFileSync(new URL("../src/index.css", import.meta.url), "utf8");
const T = Object.fromEntries([...css.matchAll(/--color-([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})/g)].map((m) => [m[1], m[2]]));

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(T[a]), lum(T[b])].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// usage : texte (4,5) · gros (3 : ≥ 24 px, ou ≥ 19 px gras) · ui (3 : bordures, anneaux, pictos)
// interdit : paire à ne pas utiliser pour porter une information
const NEED = { texte: 4.5, gros: 3, ui: 3 };
const PAIRS = [
  ["cream", "navy", "texte"], ["cream", "navy-2", "texte"], ["cream", "navy-3", "texte"],
  ["cream-muted", "navy", "texte"], ["cream-muted", "navy-2", "texte"], ["cream-muted", "navy-3", "texte"],
  ["accent", "navy", "texte"], ["accent", "navy-2", "texte"],
  ["navy", "bg", "texte"], ["navy", "surface", "texte"], ["navy", "accent", "texte"], ["navy", "cream-2", "texte"],
  ["ink", "bg", "texte"], ["ink", "surface", "texte"], ["ink", "surface-2", "texte"], ["ink", "accent", "texte"],
  ["ink-2", "bg", "texte"], ["ink-2", "surface", "texte"], ["ink-2", "surface-2", "texte"],
  ["ink-3", "bg", "texte"], ["ink-3", "surface", "texte"], ["ink-3", "surface-2", "texte"], ["ink-3", "cream-2", "texte"],
  ["surface", "primary", "texte"], ["surface", "primary-600", "texte"], ["surface", "navy", "texte"],
  ["primary", "surface", "texte"], ["primary-600", "bg", "texte"], ["primary-600", "primary-50", "texte"],
  ["primary", "bg", "gros"], ["primary", "navy", "gros"], ["primary", "bg", "ui"],
  ["success-ink", "bg", "texte"], ["success-ink", "success-50", "texte"],
  ["warning-ink", "bg", "texte"], ["warning-ink", "warning-50", "texte"],
  ["danger-ink", "bg", "texte"], ["danger-ink", "danger-50", "texte"],
  ["info-ink", "bg", "texte"], ["info-ink", "info-50", "texte"],
  ["accent-ink", "bg", "texte"], ["accent-ink", "accent-50", "texte"],
  ["ink", "success", "texte"], ["ink", "warning", "texte"], ["navy", "tier-rookie", "texte"],
  ["success", "navy", "ui"], ["warning", "navy", "ui"], ["accent", "navy", "ui"],
  ["ink-3", "navy", "interdit"], ["primary", "bg", "interdit"],
  ["accent", "bg", "interdit"], ["success", "surface", "interdit"], ["warning", "surface", "interdit"],
  ["danger", "surface", "interdit"], ["info", "surface", "interdit"], ["surface", "success", "interdit"],
  ["surface", "warning", "interdit"], ["navy-2", "navy", "interdit"],
];

const md = process.argv.includes("--md");
const fr = (n) => n.toFixed(2).replace(".", ",");
let failed = 0;
const rows = PAIRS.map(([fg, bg, use]) => {
  if (!T[fg] || !T[bg]) throw new Error(`token inconnu : ${fg} / ${bg}`);
  const r = ratio(fg, bg);
  let verdict;
  if (use === "interdit") verdict = r >= 4.5 ? "passe (à reclasser)" : r >= 3 ? "gros texte seulement" : "décor seulement";
  else {
    const ok = r >= NEED[use];
    if (!ok) failed++;
    verdict = ok ? "OK" : "ÉCHEC";
  }
  const label = use === "interdit" ? "texte courant, interdit" : `${use} (${fr(NEED[use])})`;
  return [fg, bg, fr(r), label, verdict];
});

if (md) {
  console.log("| Texte | Fond | Ratio | Usage (seuil) | Verdict |\n|---|---|---|---|---|");
  rows.forEach((r) => console.log(`| \`${r[0]}\` | \`${r[1]}\` | ${r[2]} | ${r[3]} | ${r[4]} |`));
} else rows.forEach((r) => console.log(r[0].padEnd(13), "sur", r[1].padEnd(13), r[2].padStart(6), " ", r[3].padEnd(24), r[4]));
console.log(`\n${rows.filter((r) => !r[3].includes("interdit")).length} paires autorisées, ${failed} échec(s).`);
process.exit(failed ? 1 : 0);
