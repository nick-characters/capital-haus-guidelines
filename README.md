# Capital Haus brand guidelines

The Capital Haus brand guidelines site, live at https://guidelines.capital.haus.
Built by Characters Agency with React, TypeScript and Vite. Plain CSS, no framework.

## Deploys

Every push to `main` deploys to Cloudflare Pages (project `capital-haus-guidelines`).

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | `22.23.5` (from `.node-version`) |

## Working on it

```sh
npm install
npm run dev      # local site at http://localhost:5173
npm run build    # token lint, type check, production build into dist/
```

## How it's organised

- `src/design/tokens.json` is the single source of truth for colour, type, spacing, sizes, radii and motion.
  `npm run tokens` regenerates `tokens.css`; the build fails if any CSS uses a value outside the tokens.
- `src/content/*.ts` holds all copy. `src/content/nav.ts` is the section and block registry that drives
  the sidebar, numbering and search.
- `src/components/` holds the shared components: layout primitives (`Stack`, `Cluster`, `Split`, `Table`),
  UI controls, brand elements (logo, fingerprint, swatch) and the shell.
- `src/sections/` has one file per guidelines section.

## Assets

Downloadable and displayed files live in `public/` and are committed, so a deploy only needs `npm run build`.
They are generated from the source files in `raw/` by:

```sh
npm run assets   # needs rsvg-convert and Python 3 with Pillow
```

This also refreshes `src/content/generated/` (file sizes and image dimensions). Run it whenever a file in
`raw/` changes, then commit the results.

## Fonts

Maison Neue and NB Architekt are licensed typefaces. Keep this repository private unless the licences
allow redistribution.
