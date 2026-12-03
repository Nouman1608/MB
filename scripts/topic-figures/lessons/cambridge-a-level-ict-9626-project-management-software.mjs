import { svg } from '../style.mjs';
import { C, W, T, card, tc, pill } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-project-management-software';

let b = pill(20, 112, 400, 36, 'Where it runs', { fill: C.tealLight });
b += pill(480, 112, 400, 36, 'Who uses it', { fill: C.cream });
const left = [
  ['Desktop', 'Installed on a computer'],
  ['Mobile', 'App on phone or tablet'],
  ['Web-based', 'Runs in a browser; data on the provider’s servers'],
];
const right = [
  ['Personal', 'One person’s own tasks'],
  ['Single-user', 'Full package for one manager'],
  ['Collaborative', 'Many users on one plan'],
];
left.forEach(([h, d], i) => { b += card(20, 170 + i * 120, 400, h, d, { h: 104, size: 18, padTop: 14, fill: C.tealLight, edge: C.tealDark }).svg; });
right.forEach(([h, d], i) => { b += card(480, 170 + i * 120, 400, h, d, { h: 104, size: 18, padTop: 14, fill: C.cream, edge: C.olive }).svg; });
const my = 170 + 2 * 120 + 52;
b += `<line x1="422" y1="${my}" x2="478" y2="${my}" stroke="${C.rust}" stroke-width="3.5" marker-start="url(#ahR)" marker-end="url(#ahR)"/>`;
b += tc(450, 170 + 3 * 120 + 22, [['A product can be in both groups, such as a web-based collaborative tool.', { weight: 700, fill: C.rust }]], { size: 17 });

export const figures = [{
  name: '01-two-ways-to-classify',
  after: '## Types of software',
  svg: svg(W, 584, 'Two ways to classify project software', b),
  alt: 'Two groups. Where it runs: desktop (installed on a computer), mobile (an app on a phone or tablet) and web-based (runs in a browser, data on the provider\'s servers). Who uses it: personal (one person\'s own tasks), single-user (a full package for one manager) and collaborative (many users on one plan). A product can be in both groups, such as a web-based collaborative tool.',
  caption: 'Project management software is classified by where it runs and by who uses it; one product can be in both groups.',
}];
