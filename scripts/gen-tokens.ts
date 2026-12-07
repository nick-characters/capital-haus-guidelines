// Generates src/design/tokens.css (CSS custom properties) from tokens.json.
// Run: npm run tokens
import { writeFileSync } from 'node:fs';
import tokens from '../src/design/tokens.json' with { type: 'json' };

const px = (n: number) => `${n}px`;
const VW_MIN = 360;
const VW_MAX = 1440;

function fluid(min: number, max: number) {
  if (min === max) return px(min);
  const slope = (max - min) / (VW_MAX - VW_MIN);
  return `clamp(${px(min)}, calc(${px(min)} + ${+(slope * 100).toFixed(4)} * (100vw - ${px(VW_MIN)}) / 100), ${px(max)})`;
}
const fluidVw = (o: { min: number; vw: number; max: number }) => `clamp(${px(o.min)}, ${o.vw}vw, ${px(o.max)})`;

const fam: Record<string, string> = {
  title: `'CH Maison Bold', 'Helvetica Neue', Arial, sans-serif`,
  body: `'CH Maison Book', 'Helvetica Neue', Arial, sans-serif`,
  label: `'CH Architekt', 'Helvetica Neue', Arial, sans-serif`,
};

const lines: string[] = [];
const add = (k: string, v: string | number) => lines.push(`  --${k}: ${v};`);

lines.push('/* Colour */');
for (const c of [...tokens.color.neutral, ...tokens.color.accent]) add(`c-${c.id}`, c.hex);
add('logo-dark', tokens.color.logo.dark);
add('logo-light', tokens.color.logo.light);

lines.push('', '  /* Type */');
for (const [k, v] of Object.entries(fam)) add(`font-${k}`, v);
for (const s of tokens.type.scale) {
  add(`fs-${s.id}`, fluid(s.min, s.max));
  add(`lh-${s.id}`, (tokens.type.lineHeight as Record<string, number>)[s.lh]);
  add(`ff-${s.id}`, `var(--font-${s.family})`);
}
for (const [k, v] of Object.entries(tokens.type.lineHeight)) add(`lh-${k}`, v);
for (const [k, v] of Object.entries(tokens.type.tracking)) add(`tracking-${k}`, v);

lines.push('', '  /* Space */');
for (const [k, v] of Object.entries(tokens.space)) add(`s-${k}`, px(v));

lines.push('', '  /* Size */');
for (const [k, v] of Object.entries(tokens.size)) add(`size-${k}`, px(v));

lines.push('', '  /* Layout */');
add('columns', tokens.layout.columns);
add('page-margin', fluidVw(tokens.layout['page-margin']));
add('gutter', fluidVw(tokens.layout.gutter));
add('section-pad', fluidVw(tokens.layout['section-pad']));

lines.push('', '  /* Radius */');
for (const [k, v] of Object.entries(tokens.radius)) add(`r-${k}`, px(v));

lines.push('', '  /* Motion */');
add('ease', tokens.motion.ease);
for (const k of ['fast', 'base', 'slow', 'drift'] as const) add(`dur-${k}`, `${tokens.motion[k]}ms`);

lines.push('', '  /* Layers */');
for (const [k, v] of Object.entries(tokens.z)) add(`z-${k}`, v);

lines.push('', '  /* Fingerprint */');
add('fp-opacity', tokens.fingerprint.opacity);

const header = `/* GENERATED from tokens.json by scripts/gen-tokens.ts. Do not edit by hand.\n   Breakpoints (for reference; media queries can't read variables): ${Object.entries(tokens.breakpoint)
  .map(([k, v]) => `${k} ${v}px`)
  .join(', ')} */\n`;
writeFileSync(new URL('../src/design/tokens.css', import.meta.url), `${header}:root {\n${lines.join('\n')}\n}\n`);
console.log(`tokens.css: ${lines.filter((l) => l.startsWith('  --')).length} tokens`);
