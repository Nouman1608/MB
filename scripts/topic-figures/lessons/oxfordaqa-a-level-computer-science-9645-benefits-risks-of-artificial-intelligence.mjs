// Benefits and risks are linked (notes table of the same name).
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext, arr } from '../_oxa-cs-helpers.mjs';
export const slug = 'oxfordaqa-a-level-computer-science-9645-benefits-risks-of-artificial-intelligence';
const rows = [
  ['Learns from large data sets', ['Accurate and consistent', 'decisions'], ['Biased or wrong data is', 'repeated consistently']],
  ['Fast and cheap', ['Large tasks affordable;', 'wide access'], ['Fewer jobs needed']],
  ['Creates content', ['Saves time'], ['False information;', 'plagiarism']],
  ['Never tires', ['Constant monitoring'], ['Loss of privacy']],
];
let b = '';
b += cell(30, 110, 250, 44, 'AI feature', { size: 18, weight: 700, fill: C.ink, edge: C.ink, color: '#ffffff', rx: 6 });
b += cell(330, 110, 240, 44, 'Benefit', { size: 18, weight: 700, fill: C.tealDark, edge: C.tealDark, color: '#ffffff', rx: 6 });
b += cell(630, 110, 240, 44, 'Linked risk', { size: 18, weight: 700, fill: C.rust, edge: C.rust, color: '#ffffff', rx: 6 });
rows.forEach(([f, ben, risk], i) => {
  const y = 180 + i * 100;
  b += cell(30, y, 250, 76, f, { size: 16, weight: 700, fill: '#ffffff', edge: C.ink, sw: 2.5 });
  b += cell(330, y, 240, 76, ben, { size: 17, fill: C.tealLight, edge: C.tealDark, sw: 2.5 });
  b += cell(630, y, 240, 76, risk, { size: 17, fill: '#f6e3d6', edge: C.rust, sw: 2.5 });
  b += arr(282, y + 38, 326, y + 38, { color: C.ink });
  b += arr(572, y + 38, 626, y + 38, { color: C.rust, marker: 'ahR' });
});
b += ctext(450, 604, 'Each benefit comes from a feature that also creates a risk.', { size: 17, fill: C.muted });
export const figures = [{
  name: '01-benefits-linked-risks',
  after: '## How benefits and risks connect',
  svg: svg(W, 640, 'AI benefits and their linked risks', b),
  alt: 'Four AI features, each with a benefit and a linked risk. Learns from large data sets: accurate and consistent decisions, but biased or wrong data is repeated consistently. Fast and cheap: large tasks affordable and wide access, but fewer jobs needed. Creates content: saves time, but false information and plagiarism. Never tires: constant monitoring, but loss of privacy.',
  caption: 'Each benefit of AI comes from a feature that also creates a linked risk.',
}];
