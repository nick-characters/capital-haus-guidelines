// Download packs, zipped in the browser from the site's own files.
// A pack is a list of folder prefixes from the asset manifest, so new files join their pack automatically.
import JSZip from 'jszip';
import manifest from '../content/generated/manifest.json';
import { allColours } from './colour';
import { asset } from './io';

export type PackId = 'logos' | 'fonts' | 'fingerprints' | 'colours' | 'mockups' | 'all';

const prefixes: Record<Exclude<PackId, 'all'>, string[]> = {
  logos: ['dl/logos/'],
  fonts: ['dl/fonts/'],
  fingerprints: ['dl/fingerprints/'],
  colours: ['dl/colour/'],
  mockups: ['dl/mockups/'],
};
const allPacks: Exclude<PackId, 'all'>[] = ['logos', 'fonts', 'fingerprints', 'colours'];

export const packName = (id: PackId) => (id === 'all' ? 'capital-haus-brand-pack.zip' : `capital-haus-${id}.zip`);

function files(id: PackId) {
  const pre = id === 'all' ? allPacks.flatMap((p) => prefixes[p]) : prefixes[id];
  return Object.keys(manifest).filter((k) => pre.some((p) => k.startsWith(p)));
}

export function packSize(id: PackId) {
  const b = files(id).reduce((n, k) => n + (manifest as Record<string, number>)[k], 0);
  return b < 1e6 ? `${Math.round(b / 1e3)} KB` : `${(b / 1e6).toFixed(1)} MB`;
}

export async function buildPack(id: PackId): Promise<Blob> {
  const zip = new JSZip();
  const root = zip.folder(packName(id).replace('.zip', ''))!;
  await Promise.all(
    files(id).map(async (k) => {
      const res = await fetch(asset(k));
      if (!res.ok) throw new Error(k);
      root.file(k.replace(/^(dl|img)\//, ''), await res.arrayBuffer());
    }),
  );
  if (id === 'colours' || id === 'all') root.file('colour/capital-haus-colours.ase', ase());
  return zip.generateAsync({ type: 'blob', compression: 'STORE' });
}

/** Adobe Swatch Exchange file of the palette. */
function ase() {
  const enc = (s: string) => {
    const b = new Uint8Array((s.length + 1) * 2);
    for (let i = 0; i < s.length; i++) {
      b[i * 2] = s.charCodeAt(i) >> 8;
      b[i * 2 + 1] = s.charCodeAt(i) & 255;
    }
    return b;
  };
  const blocks = allColours.map((c) => {
    const name = enc(`Capital Haus ${/^\d/.test(c.name) ? `Neutral ${c.name}` : c.name}`);
    const len = 2 + name.length + 4 + 12 + 2;
    const buf = new DataView(new ArrayBuffer(6 + len));
    let o = 0;
    buf.setUint16(o, 1);
    buf.setUint32((o += 2), len);
    buf.setUint16((o += 4), name.length / 2);
    o += 2;
    name.forEach((v) => buf.setUint8(o++, v));
    'RGB '.split('').forEach((ch) => buf.setUint8(o++, ch.charCodeAt(0)));
    const n = parseInt(c.hex.slice(1), 16);
    for (const v of [(n >> 16) & 255, (n >> 8) & 255, n & 255]) {
      buf.setFloat32(o, v / 255);
      o += 4;
    }
    buf.setUint16(o, 2);
    return new Uint8Array(buf.buffer);
  });
  const head = new DataView(new ArrayBuffer(12));
  'ASEF'.split('').forEach((ch, i) => head.setUint8(i, ch.charCodeAt(0)));
  head.setUint16(4, 1);
  head.setUint16(6, 0);
  head.setUint32(8, blocks.length);
  return new Blob([new Uint8Array(head.buffer), ...blocks]);
}
