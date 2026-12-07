// Social. To add an example post: drop the file in raw/social, add an entry to `posts`, run `npm run assets`.

export type PostType = 'carousel' | 'quote';

export interface Post {
  file: string; // file name in raw/social (without extension)
  type: PostType;
  alt: string;
}

export const profile = {
  file: 'profile-mockup',
  handle: '@capitalhausau',
  name: 'Capital Haus',
  category: 'Financial Service',
  bio: 'Enabling ambition through investment.',
  link: 'capital.haus',
  rules: [
    'Profile picture: the icon in Neutral 5 on Neutral 0.5, scaled up so the circle crops it.',
    'Bio: the platform line, word for word. Link to capital.haus.',
    'Grid: posts alternate with photography in a checkerboard, so two text posts never sit side by side.',
    'Photography follows the Imagery direction: Entourage POV or Setting the scene.',
  ],
};

/** An anatomy line can link to the section that holds the full rule. */
export type Line = string | { text: string; link: { label: string; to: string } };
const FINGERPRINT: Line = { text: 'Apply the fingerprint as described in the', link: { label: 'Graphics section', to: 'fp-composition' } };

export const types: Record<PostType, { name: string; purpose: string; topics: string[]; anatomy: Line[] }> = {
  carousel: {
    name: 'Carousels',
    purpose: 'Multi-slide posts that give the audience something useful. The cover makes one clear claim; the slides that follow back it up.',
    topics: ['Market insights', 'Lessons learned', 'Founder spotlights'],
    anatomy: [
      'Cover headline in Maison Neue Bold, sentence case, four lines at most',
      FINGERPRINT,
      'An accent arrow, bottom right, to signal there is more to swipe',
      'Neutral 0.5 or Neutral 5 ground, alternating across the grid',
    ],
  },
  quote: {
    name: 'Quotes',
    purpose: 'Single posts that correct a common misconception about building a business. Motivating, but honest and unfiltered.',
    topics: ['Myths about raising', 'Myths about growth', 'Myths about experience and age'],
    anatomy: [
      'The line in Architekt, uppercase, set as a callout',
      'An open quote mark, top left, in a muted neutral',
      FINGERPRINT,
      'No arrow: a quote is a single post',
    ],
  },
};

export const posts: Post[] = [
  { file: 'carousel-01-ai-partner', type: 'carousel', alt: 'Carousel cover on Neutral 0.5: “AI as a partner, not a director.” with a red arrow' },
  { file: 'carousel-02-first-cheque', type: 'carousel', alt: 'Carousel cover on Neutral 5: “From the first cheque to the first thousand customers.” with a gold arrow' },
  { file: 'quote-01-breakthrough', type: 'quote', alt: 'Quote on Neutral 5: “Every breakthrough starts as someone’s unreasonable idea.”' },
  { file: 'quote-02-differentiator', type: 'quote', alt: 'Quote on Neutral 0.5: “Years in the industry are your differentiator.”' },
];

/** Quote tone: the same misconception said three ways. Only the last is Capital Haus. */
export const tone = {
  principle: 'Write it like a parent talking to their son or daughter: someone who believes in them and won’t lie to them. Not a lecturer addressing a class, and not an influencer chasing a reaction. The hard, motivating truth.',
  checks: [
    'Plain words. If it needs a statistic or a source, it’s a carousel, not a quote.',
    'One idea, finished with a full stop. No exclamation marks, emoji or hashtags in the artwork.',
    'Honest about the cost. Name the hard part, then why it’s worth it.',
    'Speaks to the reader directly, as an equal.',
  ],
  examples: [
    {
      myth: 'You need a perfect plan to raise',
      lecturer: 'Research indicates that founders who iterate on their plan after funding tend to outperform those who don’t.',
      influencer: 'Stop waiting for perfect. Your dream won’t build itself. 🔥',
      house: 'Nobody funds a perfect plan. They fund the person who’ll fix it.',
    },
    {
      myth: 'Success should come quickly',
      lecturer: 'It is important to understand that sustainable growth requires patience over a long horizon.',
      influencer: 'Overnight success is a lie they don’t want you to know. 👀',
      house: 'It’ll take longer than you think. Build like you already know that.',
    },
    {
      myth: 'Failing once means you’re finished',
      lecturer: 'Failure should be viewed as a valuable learning opportunity within the entrepreneurial process.',
      influencer: 'Fail fast. Fail often. Fail forward. 💯',
      house: 'Losing money will teach you. Losing your nerve won’t.',
    },
  ],
};
