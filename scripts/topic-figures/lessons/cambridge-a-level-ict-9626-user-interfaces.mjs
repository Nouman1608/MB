import { svg } from '../style.mjs';
import { W, table } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-user-interfaces';

const rows = [
  ['Input', 'Typed commands', 'Pointer, clicks, taps', 'Speech or typed conversation', 'Body, hand or finger movement'],
  ['Learning needed', 'High', 'Low', 'Low', 'Low to medium'],
  ['Expert speed', 'Very fast', 'Medium', 'Slow for complex tasks', 'Medium'],
  ['Resources', 'Very few', 'High', 'Speech processing', 'Sensors and processing'],
  ['Weak in', 'Untrained users', 'Repetitive tasks', 'Noise, privacy', 'Poor lighting, long use'],
];
const t = table(20, 112, [150, 170, 170, 190, 180], ['', 'CLI', 'GUI', 'Dialogue', 'Gesture'], rows, { size: 17 });

export const figures = [{
  name: '01-interface-comparison',
  after: '## Comparing the four',
  svg: svg(W, Math.ceil(112 + t.h + 30), 'Comparing the four interface types', t.svg),
  alt: 'A grid comparing command line (CLI), graphical (GUI), dialogue and gesture-based interfaces. Input: typed commands; pointer, clicks and taps; speech or typed conversation; body, hand or finger movement. Learning needed: high, low, low, low to medium. Expert speed: very fast, medium, slow for complex tasks, medium. Resources: very few, high, speech processing, sensors and processing. Weak in: untrained users, repetitive tasks, noise and privacy, poor lighting and long use.',
  caption: 'The four interface types compared on input, learning needed, expert speed, resources and weaknesses.',
}];
