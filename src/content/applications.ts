// Approved applications. To add one: export the mockup to raw/mockups, add an entry, run `npm run assets`.
// Each note links to the rule it demonstrates (`to` is a block id from content/nav.ts).
export type Channel = 'Environment' | 'Print' | 'Digital' | 'Event';

export interface Application {
  file: string;
  title: string;
  channel: Channel;
  /** 'contain' shows the whole mockup inside its frame instead of cropping it. */
  fit?: 'cover' | 'contain';
}

export const channels: Channel[] = ['Environment', 'Print', 'Digital', 'Event'];

export const applications: Application[] = [
  {
    file: 'wall-poster',
    title: 'Wall poster',
    channel: 'Environment',
  },
  {
    file: 'highway-sign',
    title: 'Highway billboard',
    channel: 'Environment',
  },
  {
    file: 'square-sign',
    title: 'Projecting sign',
    channel: 'Environment',
  },
  {
    file: 'digital-screen',
    title: 'Digital poster screen',
    channel: 'Digital',
  },
  {
    file: 'website-ipad',
    title: 'Website',
    channel: 'Digital',
  },
  {
    file: 'newspaper',
    title: 'Newspaper spread',
    channel: 'Print',
  },
  {
    file: 'magazine',
    title: 'Brochure',
    channel: 'Print',
  },
  {
    file: 'business-card',
    title: 'Business card',
    channel: 'Print',
  },
  {
    file: 'lanyard',
    fit: 'contain',
    title: 'Lanyard and pass',
    channel: 'Event',
  },
];
