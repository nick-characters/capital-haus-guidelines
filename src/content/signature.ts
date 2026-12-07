// Email signature. Personal details are typed in on the site; everything else comes from here.
// When the base template with business details arrives, edit `company` only.
export const company = {
  name: 'Capital Haus',
  website: 'https://capital.haus',
  websiteUrl: 'https://capital.haus',
  social: '@capitalhausau',
  socialUrl: 'https://www.instagram.com/capitalhausau',
  offices: ['Sydney', 'Dubai', 'London'],
  /**
   * Where the two signature images are hosted (ending in /), e.g. 'https://capital.haus/email/'.
   * Upload public/email/signature-logo.png and signature-fingerprint.png there.
   * Left empty, the images are embedded in the copied signature instead, which Outlook and
   * Apple Mail keep but Gmail removes.
   */
  imageBase: 'https://guidelines.capital.haus/email/',
};

/** Only the personal details change; everything below the divider is the same on every signature. */
export const fields = [
  { id: 'name', label: 'Full name', placeholder: 'Alex Morgan', required: true },
  { id: 'title', label: 'Job title', placeholder: 'Investment Director', required: true },
  { id: 'phone', label: 'Contact number', placeholder: '+61 400 000 000', required: true },
  { id: 'location', label: 'Office location', placeholder: 'Sydney', required: true },
] as const;

export type SignatureData = Record<(typeof fields)[number]['id'], string>;

/** Brand fonts first (the CH names are this site's own copies, so the preview matches the design), then mail-safe fallbacks. */
export const emailFonts = {
  title: "'CH Maison Bold', 'Maison Neue', Helvetica, Arial, sans-serif",
  body: "'CH Maison Book', 'Maison Neue Book', 'Maison Neue', Helvetica, Arial, sans-serif",
  label: "'CH Architekt', 'NB Architekt Pro', 'NB Architekt', Helvetica, Arial, sans-serif",
};

export const setupSteps: Record<string, string[]> = {
  Gmail: [
    'Open Gmail, click the gear icon, then See all settings.',
    'In the General tab, scroll to Signature and click Create new.',
    'Paste your signature into the box (Ctrl/Cmd + V).',
    'Set it as the default for new emails and replies, then Save changes at the bottom.',
  ],
  'Outlook (desktop)': [
    'Go to File, then Options, then Mail, then Signatures.',
    'Click New, name it “Capital Haus”.',
    'Paste your signature into the editor.',
    'Choose it as the default for new messages and replies, then OK.',
  ],
  'Outlook (web)': [
    'Click the gear icon, then Account, then Signatures.',
    'Click New signature and paste.',
    'Select it as the default for new messages and replies, then Save.',
  ],
  'Apple Mail': [
    'Open Mail, then Settings, then Signatures.',
    'Choose your account and click +.',
    'Untick “Always match my default message font”, then paste.',
  ],
  iPhone: [
    'Open this page on your phone and tap Copy signature.',
    'Open Settings, then Apps, then Mail, then Signature.',
    'Paste. iPhone keeps the text styling but may leave out the images.',
  ],
};
