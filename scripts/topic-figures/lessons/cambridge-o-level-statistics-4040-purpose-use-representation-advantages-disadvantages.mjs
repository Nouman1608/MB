// Figures for Cambridge O Level Statistics (4040), Purpose, use, advantages and disadvantages of representations (2.4).
// Scenario is the lesson's Worked example 3: a bag of rice drawn twice as tall and twice as wide to show doubled sales.
import { C, svg, t } from '../style.mjs';
import { dash, line, rect, note } from '../shapes.mjs';
import { tc } from '../o-level-statistics-helpers.mjs';

export const slug = 'cambridge-o-level-statistics-4040-purpose-use-representation-advantages-disadvantages';
const W = 900;
const w1 = 70, h1 = 100;          // first bag
const w2 = 2 * w1, h2 = 2 * h1;   // "twice as tall and twice as wide"
if ((w2 * h2) / (w1 * h1) !== 4) throw new Error('area');

const bag = (x, y, w, h, fill = '#efdfa8') =>
  rect(x, y, w, h, fill, C.ink, 3, 10) +
  line(x + 6, y + h * 0.16, x + w - 6, y + h * 0.16, C.ink, 2.5) +
  `<circle cx="${x + w / 2}" cy="${y + h * 0.58}" r="${w * 0.2}" fill="none" stroke="${C.ink}" stroke-width="2"/>`;

function art() {
  const o = [];
  // left panel: misleading picture
  o.push(rect(40, 110, 410, 400, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(245, 145, 'Misleading: both height and width doubled', { size: 18, weight: 700, fill: C.rust }));
  const base = 450;
  o.push(bag(100, base - h1, w1, h1));
  o.push(tc(100 + w1 / 2, base + 26, 'before', { size: 16, fill: C.muted }));
  const bx = 230;
  o.push(bag(bx, base - h2, w2, h2));
  // 2 x 2 grid of copies of the first bag inside the second
  o.push(dash(bx + w1, base - h2, bx + w1, base, C.rust, 2.5));
  o.push(dash(bx, base - h1, bx + w2, base - h1, C.rust, 2.5));
  o.push(tc(bx + w2 / 2, base + 26, 'after: “sales have doubled”', { size: 16, fill: C.muted }));
  o.push(tc(245, 185, 'Area is 2 × 2 = 4 times the first picture', { size: 17, weight: 700 }));
  o.push(tc(245, 210, 'so sales look four times as large', { size: 16, fill: C.muted }));
  // right panel: fair pictogram
  o.push(rect(470, 110, 390, 400, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(665, 145, 'Fair: same-size pictures, twice as many', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(bag(530, base - h1, w1, h1));
  o.push(tc(565, base + 26, 'before', { size: 16, fill: C.muted }));
  o.push(bag(680, base - h1, w1, h1));
  o.push(bag(770, base - h1, w1, h1));
  o.push(tc(775, base + 26, 'after', { size: 16, fill: C.muted }));
  o.push(tc(665, 185, 'Two symbols against one:', { size: 17, weight: 700 }));
  o.push(tc(665, 210, 'area matches the doubling', { size: 16, fill: C.muted }));
  const n = note(40, 540, 820, [
    'Readers judge a picture by its area, so scaling in two directions exaggerates the change.',
    ['Draw equal-size symbols, with a key, or use a bar chart.', { fill: C.tealDark }],
  ], { head: false });
  o.push(n.svg);
  return svg(W, 540 + n.height + 36, 'A picture doubled in two directions is four times as large', o.join('\n'));
}

export const figures = [
  { name: '01-doubled-picture', after: '## Representations that mislead', svg: art(),
    alt: 'Two panels. On the left, a bag of rice is drawn once, then again twice as tall and twice as wide; dashed lines show that the larger bag has the area of four of the smaller ones, so sales look four times as large. On the right, the fair version shows equal-size bags, two against one, so the picture area matches the doubling.',
    caption: 'Doubling a picture’s height and width quadruples its area; equal-size symbols show a doubling fairly.' },
];
