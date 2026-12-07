// Verbal identity, from the brand concept presentation.
export const archetype = {
  primary: 'Ruler',
  secondary: 'Magician',
  text: 'Capital Haus is a Ruler. It takes charge of every situation it’s part of and gives each business the resources, platform and expertise to grow and endure. It carries authority, so investors and partners take those businesses more seriously, and it holds them to practical standards that keep them strong. Inside the house it’s a patriarch: approachable, personally invested and there whenever its leaders need it. The Magician is evident in how it turns capable people into owners and leaders who go further than they thought they could.',
  line: 'The Capital Haus Ruler protects what it builds and expects more of those inside it than they expect of themselves.',
};

export const character = [
  { name: 'Inspiring', text: 'People do more than they thought they could because the house believes in them and shows them what’s possible.' },
  { name: 'Loyal', text: 'The house stands by its people and businesses through good times and hard ones, and keeps every commitment it makes.' },
  { name: 'Decisive', text: 'Calls are made clearly and quickly, and the house owns the outcome.' },
  { name: 'Pragmatic', text: 'Every decision is judged by its practical effect on the business and the people running it.' },
];

export const tone = [
  {
    name: 'Articulate',
    line: 'Every word is chosen',
    text: 'Capital Haus speaks with the ease of a house that knows its world. It uses precise language, assumes an intelligent reader and never reaches for jargon to sound credible. Sentences are economical and considered, so the sophistication comes from restraint and command of the subject rather than from elaborate vocabulary.',
  },
  {
    name: 'Irreverent',
    line: 'Respect the work, not the conventions',
    text: 'Capital Haus doesn’t take the category’s self-importance seriously. It’s direct and confident, with an edge of attitude that comes from not needing anyone’s approval, and it’s willing to say what others in its world won’t. The irreverence is always aimed at convention and cliché, never at clients, their capital or the commitments the house makes.',
  },
  {
    name: 'Understated',
    line: 'Say less than you know',
    text: 'Capital Haus never oversells or explains everything. It lets the work and the results carry the weight, and holds back enough that people come away wanting to know more. The pull comes from quiet confidence.',
  },
];

export const voiceSummary =
  'Capital Haus writes the way it operates: with confidence, economy and a willingness to step outside how the category usually talks. Every piece of communication should read as if it came from someone who knows exactly what they’re doing and doesn’t need to prove it.';

export const rules = [
  {
    rule: 'Capital Haus doesn’t speak in generalities. It names the people and exactly what they bring.',
    before:
      'We are thrilled to announce the strategic acquisition of [Firm], a transformative milestone that strengthens our position as a leading global wealth platform and unlocks significant value for our clients.',
    after:
      '[Firm] joins the house today, along with [Name] and a team of [X] international tax specialists. For clients with interests across Australia, the UK and the UAE, that means cross-border tax advice in-house, from people who’ve spent [X] years doing exactly that.',
  },
  {
    rule: 'Capital Haus doesn’t soften a problem. It names it, owns it and says what happens next.',
    before:
      'Hi all, as part of our ongoing commitment to operational excellence, we’re introducing an enhanced escalation framework to streamline communication and ensure alignment across the group. Further details will be shared in due course.',
    after:
      'Some priority issues haven’t been reaching the right people quickly enough, and that’s on us. From [date], anything that affects a client, a partner or the reputation of the house goes straight to [Name], who’ll make sure it’s dealt with by the right person in the right way. If you’re unsure whether something qualifies, send it anyway.',
  },
  {
    rule: 'Capital Haus doesn’t borrow the category’s language. It speaks in plain terms.',
    before:
      'Dear [Name], Capital Haus is a leading global investment group that partners with high-growth businesses to unlock their full potential. We would welcome the opportunity to explore potential synergies and discuss how we could add value to your business.',
    after:
      '[Name], we’ve been following what you’ve built at [Company] for a while. We’d like to buy you a coffee and hear where you want to take it next. No pitch deck required.',
  },
];

export type Audience = 'investors' | 'founders' | 'talent';
export const audiences: Record<
  Audience,
  { label: string; pillars: string[]; message: string; profile?: string; traits?: string; mindset?: string }
> = {
  investors: {
    label: 'Investors',
    pillars: ['Safe Hands', 'Active Ownership'],
    message:
      'Your capital is managed with institutional rigour and put to work in businesses we’re closely involved in, led by people we know well.',
    profile:
      'Sophisticated investors with significant capital to deploy and an appetite for private markets. Primarily high-net-worth individuals, family offices and wealthy senior executives across Europe, the Middle East and Asia-Pacific. They back people and ideas they understand, trusting their own judgment once they’re sure. Where their wealth sits is an extension of their reputation.',
    traits:
      'Experienced investors who have conventional options covered and are seeking private opportunities. Frustrated by limited quality and distance from their investments. Uneasy with investments dependent on a single person.',
    mindset:
      'Value discretion, access and credibility. Selective about who they invest with. Want to understand what they’re part of, and who’s running it. Wary of hype and stories the business can’t support. Consider private equity, venture funds, wealth managers, banks and their own networks.',
  },
  founders: {
    label: 'Founders',
    pillars: ['Partnership', 'Active Ownership'],
    message: 'Your business stays yours, and we bring the capital, expertise and support to take it further.',
    profile:
      'Founders and operators of established businesses across financial services, professional services, technology platforms and real assets, from Europe and the Middle East to Asia-Pacific. Built on instinct and conviction, they’re attached to their identity and team. Relationships start organically, with Capital Haus’ capability and network strengthening what they’ve built.',
    traits:
      'Open to complementary expertise and relationships, whether that means sporadic input or a deeper involvement. Protective of their brand and leadership, wary of dilution. Frustrated by investors who bring capital without understanding the business, or add process that slows it down.',
    mindset:
      'Value control over their direction and partners who back their judgment. They trust their instinct and challenge convention. Worry about losing their identity or becoming another portfolio business. Weigh private equity, venture capital or a sector buyer against continuing alone.',
  },
  talent: {
    label: 'Talent',
    pillars: ['Opportunity', 'Partnership'],
    message: 'Show us what you can do and we’ll keep giving you more to build with.',
  },
};

export const style = [
  { term: 'Spelling', rule: 'Australian/UK English: organisation, programme, favour, licence (noun).' },
  { term: 'The name', rule: 'Always “Capital Haus”, two words, both capitalised. Never “CH” or “Capital House”. Possessive: Capital Haus’.' },
  { term: 'The house', rule: 'Refer to the group as “the house”, lower case, once the name has been used.' },
  { term: 'Platform', rule: '“Enabling Ambition” in title case as the platform. Tailored lines in sentence case: “Enabling ambitious founders”.' },
  { term: 'Currency', rule: 'Code before the figure, no space: AUD50m, USD1.2bn. Use m and bn in headlines and tables.' },
  { term: 'Multiples and returns', rule: 'Lower-case x, no space: 3.2x. Percentages with the symbol: 18% IRR.' },
  { term: 'Numbers', rule: 'One to nine in words in running text, 10 and above in figures. Always figures for money, percentages and data.' },
  { term: 'Dates', rule: 'Day month year, no commas: 2 December 2026. Financial years as FY27.' },
  { term: 'Headlines', rule: 'Sentence case, no full stop unless there are two sentences.' },
  { term: 'Lists', rule: 'No serial comma: capital, expertise and support.' },
];

/** Phrases the house doesn't use. Edit freely: the checker reads this list. */
export const cliches: { phrase: string; why: string }[] = [
  { phrase: 'thrilled to announce', why: 'Understated: say what happened.' },
  { phrase: 'excited to announce', why: 'Understated: say what happened.' },
  { phrase: 'delighted to', why: 'Understated: lead with the news.' },
  { phrase: 'transformative', why: 'Articulate: say what actually changes.' },
  { phrase: 'game-changing', why: 'Understated: let the result carry the weight.' },
  { phrase: 'leading global', why: 'Plain terms: borrowed category language.' },
  { phrase: 'world-class', why: 'Plain terms: borrowed category language.' },
  { phrase: 'best-in-class', why: 'Plain terms: borrowed category language.' },
  { phrase: 'unlock value', why: 'Specific: name what the value is.' },
  { phrase: 'unlock significant value', why: 'Specific: name what the value is.' },
  { phrase: 'full potential', why: 'Specific: say what they could do.' },
  { phrase: 'synergies', why: 'Plain terms: say how the businesses help each other.' },
  { phrase: 'synergy', why: 'Plain terms: say how the businesses help each other.' },
  { phrase: 'add value', why: 'Specific: name the people and what they bring.' },
  { phrase: 'value-add', why: 'Specific: name the people and what they bring.' },
  { phrase: 'strategic milestone', why: 'Understated: say what happened.' },
  { phrase: 'ongoing commitment', why: 'Candour: say what you’re doing.' },
  { phrase: 'operational excellence', why: 'Candour: name the problem and the fix.' },
  { phrase: 'ensure alignment', why: 'Plain terms: say who does what.' },
  { phrase: 'streamline', why: 'Plain terms: say what gets faster or simpler.' },
  { phrase: 'in due course', why: 'Decisive: give a date.' },
  { phrase: 'leverage', why: 'Plain terms: use “use”.' },
  { phrase: 'high-growth', why: 'Specific: describe the business.' },
  { phrase: 'disrupt', why: 'Irreverent toward cliché: don’t use it.' },
  { phrase: 'cutting-edge', why: 'Plain terms: say what’s new.' },
  { phrase: 'holistic', why: 'Plain terms: say what’s included.' },
  { phrase: 'we would welcome the opportunity', why: 'Direct: ask plainly.' },
  { phrase: 'passionate about', why: 'Substance: show it through conduct.' },
];
