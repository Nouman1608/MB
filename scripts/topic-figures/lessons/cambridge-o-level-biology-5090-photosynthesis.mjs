// Cambridge O Level Biology 5090 6.1: the word equation with sources of the raw materials (lesson and notes agree).
import { C, card, line, svg, t, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'photosynthesis';
const W = 1000;
const lw = 300, rw = 300;
let body = '';
const y0 = 130, h = 120, gap = 60;
const L = [
  { head: 'Carbon dioxide', body: 'From the air, through the stomata', fill: C.cream },
  { head: 'Water', body: 'From the roots, through the xylem', fill: C.cream },
];
const R = [
  { head: 'Glucose', body: 'A carbohydrate', fill: '#d9ead3' },
  { head: 'Oxygen', body: 'Released', fill: '#d9ead3' },
];
L.forEach((c, i) => { body += card(30, y0 + i * (h + gap), lw, { size: 18, ...c, h }).svg; });
R.forEach((c, i) => { body += card(W - 30 - rw, y0 + i * (h + gap), rw, { size: 18, ...c, h }).svg; });
body += t(W / 2, y0 + h + gap / 2 - 18, 'in light', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark });
body += line(30 + lw + 14, y0 + h + gap / 2, W - 30 - rw - 14, y0 + h + gap / 2);
body += t(W / 2, y0 + h + gap / 2 + 40, 'with chlorophyll', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark });
body += t(30 + lw / 2, y0 + h + gap / 2 + 8, '+', { size: 30, weight: 700, anchor: 'middle' });
body += t(W - 30 - rw / 2, y0 + h + gap / 2 + 8, '+', { size: 30, weight: 700, anchor: 'middle' });
const H = y0 + 2 * h + gap + 40;
export const figures = [{
  name: '01-equation', after: '### The equations',
  svg: svg(W, H, 'Photosynthesis', body, 'Carbon dioxide and water make glucose and oxygen'),
  alt: 'Carbon dioxide, which comes from the air through the stomata, and water, which comes from the roots through the xylem, are joined by a plus sign on the left. An arrow labelled in light and with chlorophyll leads to glucose, a carbohydrate, and oxygen, which is released, joined by a plus sign on the right.',
  caption: 'Photosynthesis: carbon dioxide + water, in light and with chlorophyll, gives glucose + oxygen.',
}];
