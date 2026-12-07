// Image direction. To add an image: drop the file in raw/imagery, add an entry here, run `npm run assets`.
export type Approach = 'pov' | 'overhead';

export interface ImageEntry {
  file: string; // file name in raw/imagery (without extension)
  alt: string;
  approach: Approach;
  note: string; // why it works
}

export const approaches: Record<Approach, { name: string; when: string; summary: string; criteria: string[] }> = {
  pov: {
    name: 'Entourage POV',
    when: "Telling a person's story",
    summary:
      'Camera positions place the viewer in the scene rather than on the outside looking in. Shot from eye level, as though from the perspective of a member of the entourage.',
    criteria: [
      'Eye level, close to the action',
      'Subject is active, never posed or isolated',
      'Hands, tools and work in progress over faces to camera',
      'The viewer feels part of the moment, not a spectator',
    ],
  },
  overhead: {
    name: 'Overhead Context',
    when: 'Setting the scene',
    summary:
      'Establishes the environment through high-angle shots, capturing the influences surrounding a story. Shot through a frame or foreground object.',
    criteria: [
      'High angle or wide, showing the whole environment',
      'A frame or foreground object in shot (window, doorway, structure)',
      'Context first: the place explains the story',
      'Motion and light used to suggest momentum',
    ],
  },
};

export const principles = [
  'Content is always human-first: the stories, challenges and journeys of founders.',
  'Every photo starts with "What does this photo say?" Nothing is decorative.',
  'Not portraits. The subject is active, in action or in context.',
  'You are in the moment with the people experiencing it, not on the outside spectating.',
];

export const images: ImageEntry[] = [
  { file: 'content-pov', alt: 'View from the driver’s seat on a winding road behind motorcycles', approach: 'pov', note: 'The viewer is in the car, part of the journey. Eye level, in motion.' },
  { file: 'direction-03-meeting', alt: 'A founder mid-conversation at a table, seen from beside a colleague', approach: 'pov', note: 'Over-the-shoulder framing puts the viewer at the table, not across it.' },
  { file: 'imagery-01', alt: 'An open hand holding seeds over soil', approach: 'pov', note: 'Hands and material, not faces. The work is the subject.' },
  { file: 'imagery-03-hands', alt: 'Hands working in soil, crouched close to the ground', approach: 'pov', note: 'Close, active and unposed. Effort is visible.' },
  { file: 'direction-02-porsche', alt: 'Coffee and breakfast on a café table with a red sports car beyond', approach: 'pov', note: 'A seat at the table. Ambition sits in the background, not the foreground.' },
  { file: 'content-overhead', alt: 'Aerial view of land through an aircraft window', approach: 'overhead', note: 'High angle through a frame: the window sets the context.' },
  { file: 'overhead-01-street', alt: 'A lone figure crossing a city intersection in a band of light, seen from high above', approach: 'overhead', note: 'Light picks out one person in a busy system: the context makes the story.' },
  { file: 'overhead-02-desk', alt: 'A woman reading at a desk in low evening light, seen from above', approach: 'overhead', note: 'The space around her says how she works before she does.' },
  { file: 'overhead-03-windfarm', alt: 'Wind turbines lining a road through flat farmland, seen from the air', approach: 'overhead', note: 'Scale and order: an industry shown through the landscape it shapes.' },
  { file: 'direction-01-subway', alt: 'A figure climbing stairs toward a city skyline, framed by a stairwell', approach: 'pov', note: 'Climbing behind them: the viewer follows the subject into the city.' },
  { file: 'imagery-02', alt: 'A bright laboratory with plants and benches in front of tall windows', approach: 'overhead', note: 'The environment explains the work before anyone appears.' },
  { file: 'imagery-04-motion', alt: 'A racing car blurred at speed', approach: 'overhead', note: 'Motion blur carries momentum without needing a face.' },
  { file: 'imagery-05-kerb', alt: 'Striped track kerb at night, seen from above', approach: 'overhead', note: 'Graphic, high-angle detail that suggests the bigger scene.' },
];
