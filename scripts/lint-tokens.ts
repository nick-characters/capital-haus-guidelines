// Design-system check: fails if any source file uses a raw colour, pixel, rem or ms value
// instead of a token. Run: npm run check:tokens (also runs before every build).
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import tokens from '../src/design/tokens.json' with { type: 'json' };

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const breakpoints = Object.values(tokens.breakpoint);
const allow = new Set(['src/design/tokens.css', 'src/design/tokens.json', 'src/design/fingerprint.ts']);
const rules: [RegExp, string][] = [
  [/(?<![\w&-])#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?(?:[0-9a-fA-F]{2})?\b(?![\w-])/g, 'raw hex colour (use var(--c-*) or a semantic colour)'],
  [/\brgba?\(\s*\d/g, 'raw rgb() colour'],
  [/(?<![\w-])(?!0px)\d*\.?\d+px\b/g, 'raw px value (use --s-*, --size-* or --fs-*)'],
  [/(?<![\w-])\d*\.?\d+rem\b/g, 'raw rem value'],
  [/(?<![\w-])\d+ms\b/g, 'raw duration (use --dur-*)'],
  [/font-size:\s*\d/g, 'raw font-size'],
  [/fontSize:\s*['"]?\d/g, 'raw fontSize'],
];

const problems: string[] = [];
const walk = (d: string) => {
  for (const f of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, f.name);
    if (f.isDirectory()) {
      if (f.name !== 'generated' && f.name !== 'assets') walk(p);
      continue;
    }
    if (!/\.(css|tsx?)$/.test(f.name)) continue;
    const rel = relative(root, p);
    if (allow.has(rel)) continue;
    readFileSync(p, 'utf8')
      .split('\n')
      .forEach((line, i) => {
        if (/token-lint-ignore/.test(line) || /^\s*(\/\/|\*|\/\*)/.test(line)) return;
        if (/^\s*@media/.test(line)) {
          // Media queries can't read variables: only breakpoint token values are allowed.
          for (const m of line.matchAll(/(\d+)px/g))
            if (!breakpoints.includes(+m[1])) problems.push(`${rel}:${i + 1}  ${m[0]}  not a breakpoint token (${breakpoints.join(', ')})`);
          return;
        }
        for (const [re, why] of rules) {
          for (const m of line.matchAll(re)) problems.push(`${rel}:${i + 1}  ${m[0]}  ${why}`);
        }
      });
  }
};
walk(join(root, 'src'));
if (problems.length) {
  console.error(`Design-system check failed (${problems.length}):\n${problems.join('\n')}`);
  process.exit(1);
}
console.log('Design-system check passed: no raw colours, sizes or durations outside tokens.');
