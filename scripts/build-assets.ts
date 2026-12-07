// Builds every downloadable and display asset from raw/ and the content manifests.
// Run: npm run assets   (re-run after adding a logo, font, image or mockup)
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import tokens from '../src/design/tokens.json' with { type: 'json' };
import { CANONICAL, svg as fpSvg, fileName as fpName, type Background } from '../src/design/fingerprint.ts';
import { images } from '../src/content/imagery.ts';
import { posts, profile } from '../src/content/social.ts';
import { applications } from '../src/content/applications.ts';
import { variants } from '../src/content/logo.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const P = (...p: string[]) => join(root, ...p);
const pub = (...p: string[]) => P('public', ...p);
const dirs = ['email', 'img/social', 'dl/logos', 'dl/fonts', 'dl/fingerprints', 'dl/colour', 'dl/mockups', 'img/imagery', 'img/mockups'];
rmSync(pub('dl'), { recursive: true, force: true });
rmSync(pub('img'), { recursive: true, force: true });
for (const d of dirs) mkdirSync(pub(d), { recursive: true });
mkdirSync(P('src/assets/fonts'), { recursive: true });
mkdirSync(P('src/content/generated'), { recursive: true });

const raster: object[] = [];

// Logos: SVG, PDF and PNG at 1x/2x/4x
const PNG_1X: Record<string, number> = { primary: 480, inline: 960, icon: 256 };
for (const v of variants) {
  for (const colour of ['dark', 'light']) {
    const src = P(`src/assets/logos/${v.id}-${colour}.svg`);
    const base = `capital-haus-logo-${v.id}-${colour}`;
    writeFileSync(pub('dl/logos', `${base}.svg`), readFileSync(src));
    execFileSync('rsvg-convert', ['-f', 'pdf', '-o', pub('dl/logos', `${base}.pdf`), src]);
    for (const k of [1, 2, 4]) {
      execFileSync('rsvg-convert', ['-w', String(PNG_1X[v.id] * k), '-o', pub('dl/logos', `${base}@${k}x.png`), src]);
    }
  }
}

// Fonts: originals for download, WOFF2 for the site
for (const f of readdirSync(P('raw/fonts'))) {
  writeFileSync(pub('dl/fonts', f), readFileSync(P('raw/fonts', f)));
  raster.push({ kind: 'woff2', src: P('raw/fonts', f), out: P('src/assets/fonts', f.replace('.ttf', '.woff2')) });
}

// Fingerprints: the four canonical pairs on light, dark and transparent
const backgrounds: Background[] = ['light', 'dark', 'none'];
for (const [c, e] of CANONICAL) {
  for (const bg of backgrounds) {
    const s = fpSvg(c, e, { width: 2000, height: 2000, background: bg });
    const svgPath = pub('dl/fingerprints', fpName(c, e, bg, 'svg'));
    writeFileSync(svgPath, s);
    execFileSync('rsvg-convert', ['-o', pub('dl/fingerprints', fpName(c, e, bg, 'png')), svgPath]);
  }
}

// Email signature images: small PNGs at 2x, transparent so they sit on light or dark mail backgrounds
{
  const fp = P('src/assets/email/signature-fingerprint.svg');
  mkdirSync(P('src/assets/email'), { recursive: true });
  writeFileSync(fp, fpSvg('gold', 'orange', { width: 48, height: 48, background: 'none' }));
  execFileSync('rsvg-convert', ['-w', '48', '-h', '48', '-o', P('src/assets/email/signature-fingerprint.png'), fp]);
  execFileSync('rsvg-convert', ['-h', '48', '-o', P('src/assets/email/signature-logo.png'), pub('dl/logos', 'capital-haus-logo-inline-dark.svg')]);
  copyFileSync(P('src/assets/email/signature-fingerprint.png'), pub('email', 'signature-fingerprint.png'));
  copyFileSync(P('src/assets/email/signature-logo.png'), pub('email', 'signature-logo.png'));
}

// Colour files: JSON, CSS and Adobe Swatch Exchange
const all = [...tokens.color.neutral, ...tokens.color.accent];
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
writeFileSync(
  pub('dl/colour/capital-haus-colours.json'),
  JSON.stringify(
    all.map((c) => ({ name: c.name, hex: c.hex, rgb: hexRgb(c.hex), cmyk: c.cmyk, pantone: c.pantone, role: c.role })),
    null,
    2,
  ),
);
writeFileSync(
  pub('dl/colour/capital-haus-colours.css'),
  `/* Capital Haus colours v${tokens.version} */\n:root {\n${all.map((c) => `  --ch-${slug(c.name.replace(/^(\d)/, 'neutral-$1'))}: ${c.hex};`).join('\n')}\n}\n`,
);
// (print-status README removed: values are approved)

// Imagery and mockups
for (const im of images) {
  raster.push({ kind: 'jpg', src: P('raw/imagery', `${im.file}.png`), out: pub('img/imagery', `${im.file}.jpg`), max: 1600, q: 82 });
}
for (const a of applications) {
  raster.push({ kind: 'webp', src: P('raw/mockups', `${a.file}.png`), out: pub('img/mockups', `${a.file}.webp`), max: 1600, q: 82 });
  raster.push({ kind: 'jpg', src: P('raw/mockups', `${a.file}.png`), out: pub('dl/mockups', `capital-haus-${a.file}.jpg`), max: 2400, q: 88 });
}
// Social: the profile mockup keeps its transparent background; posts are shown at up to 2x their display size
raster.push({ kind: 'webp', src: P('raw/social', `${profile.file}.webp`), out: pub('img/social', `${profile.file}.webp`), max: 1600, q: 86 });
for (const p of posts) raster.push({ kind: 'webp', src: P('raw/social', `${p.file}.png`), out: pub('img/social', `${p.file}.webp`), max: 1440, q: 90 });
execFileSync('python3', ['-I', P('scripts/raster.py')], { input: JSON.stringify(raster), stdio: ['pipe', 'inherit', 'inherit'] });

// Zips are built in the browser (src/lib/packs.ts): the host can't serve .zip files.

// Manifest of file sizes, shown on download buttons
const manifest: Record<string, number> = {};
const walk = (d: string) => {
  for (const f of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, f.name);
    if (f.isDirectory()) walk(p);
    else manifest[p.slice(pub().length + 1)] = statSync(p).size;
  }
};
walk(pub('dl'));
walk(pub('img'));
writeFileSync(P('src/content/generated/manifest.json'), JSON.stringify(manifest, null, 1));

// Pixel dimensions of display images, so the page reserves their space before they load (no layout shift)
const dims = execFileSync('python3', ['-I', '-c', `
import json, glob, os
from PIL import Image
root = ${JSON.stringify(pub())}
print(json.dumps({os.path.relpath(f, root): Image.open(f).size for f in glob.glob(root + '/img/**/*.*', recursive=True)}))
`]).toString();
writeFileSync(P('src/content/generated/dims.json'), dims);
const total = Object.values(manifest).reduce((a, b) => a + b, 0);
console.log(`assets: ${Object.keys(manifest).length} files, ${(total / 1e6).toFixed(1)} MB`);

function hexRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
