// Logo versions and rules.
export type LogoVariant = 'primary' | 'inline' | 'icon';
export type LogoColour = 'dark' | 'light';

export interface Variant {
  id: LogoVariant;
  name: string;
  ratio: [number, number]; // viewBox width, height
  use: string;
  /** Clear space on every side, as a multiple of x, where x = the height of the logo itself. */
  clearSpace: number;
  minPx: number; // minimum width on screen
  minMm: number; // minimum width in print
}

export const variants: Variant[] = [
  {
    id: 'primary',
    name: 'Stacked',
    ratio: [223.42, 125.17],
    use: 'The default. Use where the space is square or taller than it is wide.',
    clearSpace: 0.5,
    minPx: 80,
    minMm: 20,
  },
  {
    id: 'inline',
    name: 'Inline',
    ratio: [469.04, 67.98],
    use: 'Wide or short spaces: web headers, email signatures, billboards, fascias.',
    clearSpace: 1,
    minPx: 120,
    minMm: 30,
  },
  {
    id: 'icon',
    name: 'Icon',
    ratio: [67.98, 67.98],
    use: 'Avatars, favicons, app tiles, and as a sign-off once the full logo has already appeared.',
    clearSpace: 0.5,
    minPx: 16,
    minMm: 5,
  },
];


export type Space = 'wide' | 'square' | 'small';
export type Ground = 'n-05' | 'n-5' | 'image' | 'fingerprint';

export const spaces: { id: Space; label: string; variant: LogoVariant; why: string }[] = [
  { id: 'wide', label: 'Inline', variant: 'inline', why: 'For spaces wider than about 3:1: headers, signatures, billboards, fascias.' },
  { id: 'square', label: 'Stacked', variant: 'primary', why: 'The default. Sits best in square and portrait formats.' },
  { id: 'small', label: 'Icon', variant: 'icon', why: 'Avatars, favicons and small sizes, or as a sign-off once the full logo has appeared.' },
];

export const grounds: { id: Ground; label: string; colour: LogoColour; rule: string }[] = [
  { id: 'n-05', label: 'Light (0.5)', colour: 'dark', rule: 'Dark logo on light neutrals 0.5 to 1.5.' },
  { id: 'n-5', label: 'Dark (5)', colour: 'light', rule: 'Light logo on dark neutrals 3 to 5.' },
  { id: 'image', label: 'Photograph', colour: 'light', rule: 'Place the logo over the calmest, darkest area of the image. If no area is calm, don’t place it over the image.' },
  { id: 'fingerprint', label: 'Fingerprint', colour: 'light', rule: 'On a dark ground, the logo may sit over a fingerprint’s soft outer edge, never its bright centre.' },
];


export const misuse = [
  { id: 'stretch', wrong: 'Stretched or squashed', fix: 'Always scale proportionally.' },
  { id: 'gradient', wrong: 'Gradient applied to the logo', fix: 'The logo is always flat, dark or light.' },
  { id: 'accent', wrong: 'Recoloured in an accent', fix: 'Accents are for fingerprints and pills, never the logo.' },
  { id: 'rotate', wrong: 'Rotated', fix: 'The logo always sits level.' },
  { id: 'rearrange', wrong: 'Icon and words rearranged', fix: 'Use only the three supplied lockups.' },
  { id: 'centre', wrong: 'Logo over a fingerprint’s bright centre', fix: 'Keep it to the soft outer edge, on dark.' },
];
