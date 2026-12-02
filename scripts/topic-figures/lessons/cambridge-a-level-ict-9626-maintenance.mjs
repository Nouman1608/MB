import { svg } from '../style.mjs';
import { C, W, card, arrow, pill } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-maintenance';

let b = pill(20, 108, 400, 32, 'What caused the change?', { fill: C.tealLight });
b += pill(480, 108, 400, 32, 'Type of maintenance', { fill: C.cream });
const rows = [
  ['A fault happened', 'Corrective', 'Fix faults found in use'],
  ['The environment changed (law, device, operating system)', 'Adaptive', 'Change the system for a changed environment'],
  ['Users want it better; nothing is wrong', 'Perfective', 'Improve a working system'],
  ['Nothing has gone wrong yet; removing a risk', 'Preventive', 'Avoid future problems'],
];
const H = 96, G = 26;
rows.forEach(([cause, type, what], i) => {
  const y = 156 + i * (H + G);
  b += card(20, y, 400, '', cause, { h: H, size: 18, align: 'center', fill: C.tealLight, edge: C.tealDark }).svg;
  b += arrow(422, y + H / 2, 478, y + H / 2, { w: 3 });
  b += card(480, y, 400, type, what, { h: H, size: 18, align: 'center', fill: C.cream, edge: C.olive }).svg;
});

export const figures = [{
  name: '01-spot-the-type',
  after: '## The four types',
  svg: svg(W, 156 + 4 * H + 3 * G + 30, 'Spot the type of maintenance', b),
  alt: 'Four causes matched to four types of maintenance. A fault happened: corrective, which fixes faults found in use. The environment changed, such as law, device or operating system: adaptive, which changes the system for the changed environment. Users want it better and nothing is wrong: perfective, which improves a working system. Nothing has gone wrong yet and a risk is being removed: preventive, which avoids future problems.',
  caption: 'Ask what caused the change: a fault (corrective), a changed environment (adaptive), a wish for improvement (perfective) or a risk to remove (preventive).',
}];
