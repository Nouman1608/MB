import { svg } from '../style.mjs';
import { C, W, card, arrow, pill } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-technology-enhanced-learning';

let b = pill(20, 108, 380, 32, 'Scenario', { fill: C.tealLight });
b += pill(440, 108, 190, 32, 'Likely choice', { fill: C.cream });
b += pill(660, 108, 220, 32, 'Reason', { fill: C.panel });
const rows = [
  ['Staff safety training repeated yearly', 'CBT', 'Consistent, repeatable, progress recorded'],
  ['Learning to use a spreadsheet function today', 'Online tutorial', 'Quick, specific, free'],
  ['A school with its own network and tracking needs', 'Networked course', 'Teachers can set and mark work'],
  ['Thousands of adult learners worldwide', 'MOOC', 'Scale and low cost'],
  ['A rural school needs a specialist teacher', 'Video-conferencing', 'Live access without travel'],
];
const H = 80, P = 96;
rows.forEach(([s, m, r], i) => {
  const y = 156 + i * P;
  b += card(20, y, 380, '', s, { h: H, size: 17, fill: C.tealLight, edge: C.tealDark, align: 'center' }).svg;
  b += arrow(402, y + H / 2, 438, y + H / 2, { w: 3 });
  b += card(440, y, 190, '', m, { h: H, size: 19, fill: C.cream, edge: C.olive, align: 'center' }).svg;
  b += arrow(632, y + H / 2, 658, y + H / 2, { w: 3 });
  b += card(660, y, 220, '', r, { h: H, size: 16, fill: C.panel, align: 'center' }).svg;
});

export const figures = [{
  name: '01-choosing-a-method',
  after: '## Matching a method to a learner',
  svg: svg(W, 156 + 5 * P + 30, 'Choosing a technology enhanced learning method', b),
  alt: 'Five scenarios matched to a delivery method and a reason. Staff safety training repeated yearly: computer-based training, because it is consistent, repeatable and records progress. Learning a spreadsheet function today: an online tutorial, quick, specific and free. A school with its own network and tracking needs: a networked course, where teachers can set and mark work. Thousands of adult learners worldwide: a MOOC, for scale and low cost. A rural school needing a specialist teacher: video-conferencing, live access without travel.',
  caption: 'Matching a scenario to the delivery method that suits it, with the reason.',
}];
