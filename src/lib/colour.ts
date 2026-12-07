import tokens from '../design/tokens.json';

export type Colour = (typeof tokens.color.neutral)[number];
export const neutrals = tokens.color.neutral;
export const accents = tokens.color.accent;
export const allColours: Colour[] = [...neutrals, ...accents];

export function rgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function lum(hex: string) {
  const c = rgb(hex).map((v) => {
    const x = v / 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
export function contrast(a: string, b: string) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}
export const label = (c: Colour) => (/^\d/.test(c.name) ? `Neutral ${c.name}` : c.name);
export const cssVar = (c: Colour) => `var(--c-${c.id})`;

export function cssVariables() {
  return `:root {\n${allColours.map((c) => `  --ch-${c.id}: ${c.hex};`).join('\n')}\n}`;
}
