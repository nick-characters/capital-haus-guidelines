// Resources: brand pack contents, contact and version history.
import type { PackId } from '../lib/packs';

export const pack: { id: PackId; label: string; detail: string }[] = [
  { id: 'logos', label: 'Logos', detail: 'SVG, PDF, PNG at 1x/2x/4x, dark and light' },
  { id: 'fonts', label: 'Fonts', detail: 'Maison Neue Bold and Book, NB Architekt Pro' },
  { id: 'fingerprints', label: 'Fingerprints', detail: 'Four master pairs on light, dark and transparent' },
  { id: 'colours', label: 'Colours', detail: 'ASE swatches, CSS and JSON' },
  { id: 'mockups', label: 'Applications', detail: 'Every approved mockup' },
];

export const contact = {
  name: 'Characters Agency',
  role: 'Brand guardians: approvals, questions and new assets',
  email: 'hello@characters.agency',
  turnaround: 'Allow two working days for approvals.',
};

/** The guidelines' public address, used for copied links. Update if the site moves. */
export const siteUrl = 'https://guidelines.capital.haus';

export const version = '1.0';
export const changelog = [
  { version: '1.0', date: 'December 2026', changes: ['First release of the Capital Haus guidelines.'] },
];
