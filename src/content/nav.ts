// Site structure: sections and their blocks. The sidebar, section headers, block headings
// and search all read from here, so renaming or reordering happens in one place.
export interface BlockDef {
  id: string;
  title: string;
  intro?: string;
  keywords?: string;
  draft?: string; // shows a Draft badge with this note
}
export interface SectionDef {
  id: string;
  num: string; // set from the order below
  title: string;
  question: string;
  who: string;
  blocks: BlockDef[];
}

const ordered: Omit<SectionDef, 'num'>[] = [
  {
    id: 'logo',
    title: 'Logo',
    question: 'Which logo, how big, how much space, and where is the file?',
    who: 'Everyone',
    blocks: [
      { id: 'logo-selector', title: 'Choose a logo', intro: 'Pick the version, then what it is used on. The right colour and file follow.', keywords: 'variant primary stacked inline icon dark light which logo' },
      { id: 'logo-size', title: 'Clear space and minimum size', keywords: 'spacing exclusion zone minimum size small', intro: 'Clear space is measured from the logo itself: x is the height of the logo you are using.' },
      { id: 'logo-misuse', title: 'Misuse', intro: 'The six mistakes people are most likely to make. Tap a card to see the fix.', keywords: 'dont misuse incorrect wrong' },
      { id: 'logo-downloads', title: 'Download the logo', keywords: 'svg png pdf files download logo pack' },
    ],
  },
  {
    id: 'colour',
    title: 'Colour',
    question: 'What are the values, and what can each colour be used for?',
    who: 'Designers, developers, printers',
    blocks: [
      { id: 'colour-swatches', title: 'Palette', intro: 'Warm neutrals carry the brand. Text is always black or white. Accents appear only in fingerprints.', keywords: 'hex rgb cmyk pantone neutral accent red orange gold blue' },
      { id: 'colour-contrast', title: 'Contrast checker', intro: 'Check a text and background pair before you use it.', keywords: 'accessibility wcag contrast ratio legible' },
      { id: 'colour-links', title: 'Links and buttons', intro: 'Buttons (download, copy) sit in a padded frame where only the corners show. Links and toggles are underlined. All Architekt, uppercase. No filled or pill buttons.', keywords: 'button cta link states hover focus' },
      { id: 'colour-files', title: 'Colour files', keywords: 'ase swatches css json tokens figma download' },
    ],
  },
  {
    id: 'type',
    title: 'Typography',
    question: 'Which font for what, at what size, and how do I get it?',
    who: 'Designers, developers, staff building decks',
    blocks: [
      { id: 'type-families', title: 'Typefaces', intro: 'Three fonts, each with one job.', keywords: 'maison neue bold book architekt font download' },
      { id: 'type-tester', title: 'Type tester', intro: 'Type your own words. The brand rules are applied for you.', keywords: 'test preview specimen' },
      { id: 'type-scale', title: 'Type scale', intro: 'Sizes scale fluidly between mobile and desktop. Click a row to copy its CSS.', keywords: 'size line height scale css' },
      { id: 'type-numbers', title: 'Numbers', intro: 'Figures are set in Architekt so columns of numbers line up.', keywords: 'figures tables tabular data financial' },
      { id: 'type-hierarchy', title: 'Hierarchy', intro: 'How the three fonts work together. Tap any element to see its style.', keywords: 'layout specimen hierarchy example' },
    ],
  },
  {
    id: 'fingerprints',
    title: 'Graphics',
    question: 'How do I make a radial gradient that is correct, without rebuilding it by eye?',
    who: 'Designers and agencies',
    blocks: [
      { id: 'fp-cycle', title: 'The cycle', intro: 'Accents only meet their neighbours. Tap an accent to see its partners.', keywords: 'gradient pairs order rule' },
      { id: 'fp-builder', title: 'Fingerprint builder', intro: 'Build an on-brand fingerprint and export it. Every value comes from the master file.', keywords: 'gradient generator export svg png css' },
      { id: 'fp-set', title: 'Ready-made set', intro: 'The four master fingerprints on light and dark.', keywords: 'download gradient files' },
      { id: 'fp-composition', title: 'Composition', intro: 'Up to two fingerprints per composition. Tap a card to see the fix.', keywords: 'placement crop how many overlap rules' },
      { id: 'fp-motion', title: 'Motion', intro: 'On screens, a fingerprint drifts slowly. Nothing else moves.', keywords: 'animation drift video screen' },
    ],
  },
  {
    id: 'imagery',
    title: 'Imagery',
    question: 'What should our photos look like, and how do I brief or choose them?',
    who: 'Photographers, agencies, comms',
    blocks: [
      { id: 'img-principles', title: 'Direction', intro: 'Human-first, always. These are visual references, not assets for reuse.', keywords: 'photography style art direction' },
      { id: 'img-approach', title: 'Two approaches', intro: 'Choose by what the image needs to do.', keywords: 'entourage pov overhead context which' },
    ],
  },
  {
    id: 'social',
    title: 'Social',
    question: 'How should Capital Haus show up on Instagram?',
    who: 'Social and content teams, agencies',
    blocks: [
      { id: 'social-profile', title: 'Profile', intro: 'How the account is set up, and how the grid is laid out.', keywords: 'instagram profile bio handle grid avatar' },
      { id: 'social-posts', title: 'Two post types', intro: 'Carousels inform; quotes correct a misconception. Choose by what the post needs to do.', keywords: 'carousel quote post template insight founder spotlight' },
      { id: 'social-tone', title: 'Quote tone', intro: 'Quotes carry the most voice in the fewest words, so they get their own test.', keywords: 'tone voice quote misconception honest motivating' },
    ],
  },
  {
    id: 'brand',
    title: 'Brand',
    question: 'What is Capital Haus, and what should every piece of work be measured against?',
    who: 'Agencies at briefing, new staff, anyone writing a deck',
    blocks: [
      { id: 'brand-platform', title: 'Enabling Ambition', intro: 'The brand platform. It is tailored to each audience by completing the line.', keywords: 'tagline platform enabling ambitious founders investors' },
      { id: 'brand-positioning', title: 'Positioning', keywords: 'statement house of brands' },
      { id: 'brand-value', title: 'Value proposition', keywords: 'what we do proposition' },
      { id: 'brand-mission', title: 'Mission and objective', keywords: 'mission objective purpose' },
      { id: 'brand-gallery', title: 'Gallery and studio', intro: 'Founders need a studio to work in; investors need a gallery. The balance between the two decides how formal a piece should be.', keywords: 'formal expressive audience layout investors founders' },
      { id: 'brand-pillars', title: 'Pillars', intro: 'Four pillars, each covering a different foundational job. Every message is built on one or two.', keywords: 'opportunity partnership active ownership safe hands' },
      { id: 'brand-values', title: 'Values', intro: 'The principles people across the house and its brands are expected to uphold.', keywords: 'candour substance creativity ambition' },
      { id: 'brand-weatherman', title: 'The Weatherman', intro: 'The creative platform agencies build campaigns on.', keywords: 'creative platform campaign idea weather' },
    ],
  },
  {
    id: 'voice',
    title: 'Voice',
    question: 'How does Capital Haus sound, to whom, and is my draft right?',
    who: 'Comms, IR, agencies, anyone writing for the firm',
    blocks: [
      { id: 'voice-character', title: 'Character', intro: 'Capital Haus inspires its people and stays loyal to them, and makes clear, practical decisions on their behalf.', keywords: 'personality archetype ruler magician' },
      { id: 'voice-tone', title: 'Tone', intro: 'Sophisticated without being highbrow, with a luxury register and a rough edge, always leaving people wanting to be on the inside.', keywords: 'articulate irreverent understated' },
      { id: 'voice-rules', title: 'Three rules', intro: 'If it isn’t true without the polish, don’t say it.', keywords: 'examples before after rewrite' },
      { id: 'voice-checker', title: 'Cliché checker', intro: 'Paste a draft. Phrases the house doesn’t use are highlighted. Nothing you paste is stored.', keywords: 'check draft words banned phrases' },
      { id: 'voice-audiences', title: 'Audiences and messaging', intro: 'Capital Haus invests in exceptional people and stays closely involved in what they build, bringing institutional discipline and the commitment of a partner to every business in the house.', keywords: 'investors founders talent profile message' },
      { id: 'voice-style', title: 'Editorial style', keywords: 'spelling numbers dates currency grammar' },
    ],
  },
  {
    id: 'applications',
    title: 'In-Use',
    question: 'What does it look like when it’s done properly?',
    who: 'Anyone starting a new piece of work',
    blocks: [{ id: 'app-grid', title: 'In use', intro: 'The identity applied across channels. Filter by where it appears.', keywords: 'mockups examples signage print digital event' }],
  },
  {
    id: 'signature',
    title: 'Email signature',
    question: 'How do I get the correct signature into my email in under a minute?',
    who: 'Every employee',
    blocks: [
      { id: 'sig-builder', title: 'Build your signature', intro: 'Enter your details, check the preview, then copy.', keywords: 'email signature outlook gmail apple mail' },
      { id: 'sig-setup', title: 'Install it', keywords: 'paste setup instructions settings' },
    ],
  },
  {
    id: 'resources',
    title: 'Resources',
    question: 'Where is everything, who do I ask, and is this the latest version?',
    who: 'Everyone, especially agencies',
    blocks: [
      { id: 'res-pack', title: 'Brand pack', keywords: 'download everything zip assets' },
      { id: 'res-contact', title: 'Contact', keywords: 'approval questions agency characters' },
      { id: 'res-version', title: 'Version', keywords: 'changelog updates version date' },
    ],
  },
];

// Section numbers follow the order above, so moving a section renumbers everything.
export const sections: SectionDef[] = ordered.map((s, i) => ({ ...s, num: String(i + 1).padStart(2, '0') }));


export const blockById = Object.fromEntries(sections.flatMap((s) => s.blocks.map((b) => [b.id, { ...b, section: s }])));
