// Generates src/styles/tokens.css from src/styles/tokens.json (the single source of truth).
// The site has one theme, dark: every token has a single value.
import { readFileSync, writeFileSync } from 'node:fs';

const src = new URL('../src/styles/tokens.json', import.meta.url);
const out = new URL('../src/styles/tokens.css', import.meta.url);
const t = JSON.parse(readFileSync(src, 'utf8'));

const val = (v) => String(v).replace(/^\{([\w.-]+)\}$/, 'var(--$1)');
const lines = (family) => (t[family]?.tokens ?? []).map((tok) => `  --${tok.name}: ${val(tok.value)};`);
const block = (sel, lines) => `${sel} {\n${lines.join('\n')}\n}`;

const fams = t.type.families;
const staticLines = [
  ...['spacing', 'radius'].flatMap((f) => t[f].tokens.map((x) => `  --${x.name}: ${x.value};`)),
  ...Object.entries(fams).map(([k, v]) => `  --font-${k}: ${v};`),
  ...t.type.scale.map((x) => `  --${x.name}: ${x.value};`),
];
const typeClasses = t.type.groups.flatMap((g) =>
  g.styles.map((s) => {
    const lh = typeof s.lineHeight === 'number' ? s.lineHeight : s.lineHeight;
    const lines = [`  font: ${s.fontWeight} ${s.fontSize}/${lh} var(--font-${g.family});`];
    if (s.letterSpacing) lines.push(`  letter-spacing: ${s.letterSpacing};`);
    return block(`.t-${s.name}`, lines);
  }),
);

const css = [
  `/* ${t.name}: generated from tokens.json by scripts/build-tokens.mjs. Do not edit. */`,
  block(':root', ['  color-scheme: dark;', ...lines('color'), ...lines('shadow')]),
  block(':root', staticLines),
  ...typeClasses,
  '',
].join('\n\n');
writeFileSync(out, css);
console.log(`tokens.css: ${t.color.tokens.length} colours, ${typeClasses.length} type styles`);
