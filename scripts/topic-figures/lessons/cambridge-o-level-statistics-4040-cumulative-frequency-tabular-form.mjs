// Figures for Cambridge O Level Statistics (4040), Cumulative frequency in tabular form (4.1).
// Data are the lesson's Worked example 2: masses of 80 eggs.
import { C, svg, t } from '../style.mjs';
import { dash, line, dot, note } from '../shapes.mjs';
import { lin, tc, frame, xTicks, yTicks, poly, cross } from '../o-level-statistics-helpers.mjs';

export const slug = 'cambridge-o-level-statistics-4040-cumulative-frequency-tabular-form';
const W = 900;
const bounds = [45, 50, 55, 60, 65, 70, 75];
const freq = [4, 14, 27, 23, 9, 3];
const cf = [0];
freq.forEach((f) => cf.push(cf[cf.length - 1] + f));
if (cf.join() !== '0,4,18,45,68,77,80') throw new Error('cf');
const est62 = 45 + (2 / 5) * 23; // lesson: 45 + (2/5) x 23 = 54.2
if (Math.abs(est62 - 54.2) > 1e-9) throw new Error('est');

function chart() {
  const o = [];
  const x0 = 110, y0 = 500, pw = 700, ph = 340;
  const sx = lin(45, 75, x0, x0 + pw), sy = lin(0, 80, y0, y0 - ph);
  o.push(xTicks(sx, bounds, y0, { gridTo: y0 - ph }));
  o.push(yTicks(sy, [0, 20, 40, 60, 80], x0, { gridTo: x0 + pw }));
  o.push(frame(x0, y0, pw, ph));
  o.push(tc(x0 + pw / 2, y0 + 62, 'Mass, m grams (upper class boundaries)', { size: 17, weight: 700 }));
  o.push(t(x0 - 70, y0 - ph - 22, 'Cumulative frequency (eggs with m below the boundary)', { size: 17, weight: 700 }));
  o.push(poly(bounds.map((b, i) => [sx(b), sy(cf[i])]), C.tealDark, 4));
  bounds.forEach((b, i) => { o.push(cross(sx(b), sy(cf[i]), C.ink, 6, 3)); });
  // point labels
  bounds.forEach((b, i) => {
    if (i === 0) return;
    o.push(t(sx(b) - 10, sy(cf[i]) - 16, String(cf[i]), { size: 16, weight: 700, anchor: 'end', fill: C.tealDark }));
  });
  // starting point callout
  o.push(dot(sx(45), sy(0), C.mustard, 8));
  o.push(t(x0 + 16, sy(34), 'start: m &lt; 45', { size: 16, weight: 700, fill: C.olive }));
  o.push(t(x0 + 16, sy(34) + 20, 'has frequency 0', { size: 16, weight: 700, fill: C.olive }));
  o.push(dash(x0 + 8, sy(34) + 30, x0 + 2, sy(0) - 14, C.olive, 2));
  // estimate at 62
  const e = sy(est62);
  o.push(dash(sx(62), y0, sx(62), e, C.rust, 2));
  o.push(dash(x0, e, sx(62), e, C.rust, 2));
  o.push(dot(sx(62), e, C.rust, 6));
  o.push(t(x0 + 14, e - 12, 'about 54 eggs lighter than 62 g', { size: 16, weight: 700, fill: C.rust }));
  const n = note(110, 610, 700, [
    'Label each cumulative frequency with the upper boundary: 4 eggs are below 50 g.',
    'The graph starts at (45, 0) and ends at (75, 80): the last total equals n.',
  ], { head: false });
  o.push(n.svg);
  return svg(W, 610 + n.height + 36, 'Cumulative frequency of 80 egg masses', o.join('\n'));
}

export const figures = [
  { name: '01-cumulative-polygon', after: '## Grouped data: label with the upper boundary', svg: chart(),
    alt: 'A cumulative frequency polygon for the masses of 80 eggs. Points are plotted at the upper class boundaries: 45 g with 0 eggs, 50 g with 4, 55 g with 18, 60 g with 45, 65 g with 68, 70 g with 77 and 75 g with 80. A guide line at 62 g reads about 54 eggs, from the interpolation 45 plus two fifths of 23, which is 54.2.',
    caption: 'Points sit at the upper boundaries, starting from (45, 0); a reading at 62 g gives about 54 eggs lighter than 62 g.' },
];
