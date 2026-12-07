// Fingerprint (radial gradient) system. Shared by the site and the asset build script,
// so the downloadable files and the on-screen previews can never drift apart.
import tokens from './tokens.json' with { type: 'json' };

export type AccentId = 'red' | 'orange' | 'gold' | 'blue';
export type Background = 'light' | 'dark' | 'none';

const accents = tokens.color.accent;
const cycle = tokens.fingerprint.cycle as AccentId[];

export const OPACITY = tokens.fingerprint.opacity;
export const MAX_PER_COMPOSITION = tokens.fingerprint.maxPerComposition;

export function accent(id: AccentId) {
  const a = accents.find((x) => x.id === id);
  if (!a) throw new Error(`Unknown accent ${id}`);
  return a;
}

/** The two accents an accent may blend into: its neighbours on the cycle. */
export function partners(id: AccentId): [AccentId, AccentId] {
  const i = cycle.indexOf(id);
  return [cycle[(i + cycle.length - 1) % cycle.length], cycle[(i + 1) % cycle.length]];
}

/** The four pairs defined in the Figma brand file: each accent into the next on the cycle. */
export const CANONICAL: [AccentId, AccentId][] = cycle.map((c, i) => [c, cycle[(i + 1) % cycle.length]]);

export function isCanonical(centre: AccentId, edge: AccentId) {
  return CANONICAL.some(([c, e]) => c === centre && e === edge);
}

function hexToRgb(hex: string) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbaStops(centre: AccentId, edge: AccentId, opacity = OPACITY) {
  const a = hexToRgb(accent(centre).hex);
  const b = hexToRgb(accent(edge).hex);
  return tokens.fingerprint.stops.map((t) => {
    const c = a.map((v, i) => Math.round(v + (b[i] - v) * t));
    const alpha = +((1 - t) * opacity).toFixed(3);
    return { offset: t, rgb: c as [number, number, number], alpha };
  });
}

export function cssGradient(centre: AccentId, edge: AccentId, opacity = OPACITY) {
  const s = rgbaStops(centre, edge, opacity)
    .map((x) => `rgba(${x.rgb.join(', ')}, ${x.alpha}) ${x.offset * 100}%`)
    .join(', ');
  return `radial-gradient(circle closest-side, ${s})`;
}

export function bgHex(bg: Background) {
  if (bg === 'none') return null;
  const n = tokens.color.neutral;
  return bg === 'light' ? n[0].hex : n[n.length - 1].hex;
}

/** Standalone SVG of a fingerprint. Circle diameter = shorter side × scale. */
export function svg(
  centre: AccentId,
  edge: AccentId,
  opts: { width?: number; height?: number; background?: Background; scale?: number; opacity?: number } = {},
) {
  const { width = 1000, height = 1000, background = 'none', scale = 1, opacity = OPACITY } = opts;
  const r = (Math.min(width, height) / 2) * scale;
  const id = `fp-${centre}-${edge}`;
  const stops = rgbaStops(centre, edge, opacity)
    .map((x) => `<stop offset="${x.offset}" stop-color="rgb(${x.rgb.join(',')})" stop-opacity="${x.alpha}"/>`)
    .join('');
  const bg = bgHex(background);
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
    `<defs><radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${width / 2}" cy="${height / 2}" r="${r}">${stops}</radialGradient></defs>`,
    bg ? `<rect width="100%" height="100%" fill="${bg}"/>` : '',
    `<rect width="100%" height="100%" fill="url(#${id})"/>`,
    `</svg>`,
  ].join('');
}

export function fileName(centre: AccentId, edge: AccentId, bg: Background, ext: string) {
  return `capital-haus-fingerprint-${centre}-${edge}${bg === 'none' ? '' : `-on-${bg}`}.${ext}`;
}
