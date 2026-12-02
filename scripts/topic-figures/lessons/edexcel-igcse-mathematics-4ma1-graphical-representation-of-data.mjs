// Edexcel IGCSE Mathematics A (4MA1) 6.1: histogram with frequency density (notes: a bar of width 10 representing 24 has density 2.4). Higher.
import { assert, C, svg, t, line, rect, dash, arrow, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-graphical-representation-of-data';

const width = 10, freq = 24, density = freq / width;
assert.equal(density, 2.4);
assert.equal(width * density, freq);
const x0 = 110, y0 = 470, sx = 22, sy = 70; // px per unit width, per unit density
const o = [];
// axes
o.push(arrow(x0, y0, x0 + 440, y0, { color: C.ink, w: 3 }), arrow(x0, y0, x0, y0 - 340, { color: C.ink, w: 3 }));
o.push(t(x0 + 440, y0 + 36, 'class width', { size: 17, weight: 700, anchor: 'end' }));
o.push(t(x0 - 16, y0 - 352, 'frequency density', { size: 17, weight: 700, anchor: 'start' }));
for (let d = 1; d <= 4; d++) { o.push(line(x0 - 6, y0 - d * sy, x0 + 6, y0 - d * sy, C.ink, 2.5), t(x0 - 14, y0 - d * sy + 6, String(d), { size: 16, anchor: 'end', fill: C.muted })); }
const bx = x0 + 100, bw = width * sx, bh = density * sy;
o.push(rect(bx, y0 - bh, bw, bh, C.teal, C.ink, 3.5));
o.push(dash(x0, y0 - bh, bx, y0 - bh, C.rust, 2.5));
o.push(t(x0 - 14, y0 - bh + 6, '2.4', { size: 17, weight: 700, anchor: 'end', fill: C.rust }));
o.push(t(bx + bw / 2, y0 - bh / 2 - 4, 'area', { size: 20, weight: 700, anchor: 'middle' }));
o.push(t(bx + bw / 2, y0 - bh / 2 + 22, '= 24', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(line(bx, y0 + 22, bx + bw, y0 + 22, C.ink, 2.5), line(bx, y0 + 14, bx, y0 + 30, C.ink, 2.5), line(bx + bw, y0 + 14, bx + bw, y0 + 30, C.ink, 2.5));
o.push(t(bx + bw / 2, y0 + 50, 'width 10', { size: 17, weight: 700, anchor: 'middle' }));
const tx = 590;
o.push(t(tx, 190, 'Higher tier only', { size: 18, weight: 700, fill: C.olive }));
o.push(t(tx, 232, 'frequency density', { size: 20, weight: 700 }));
o.push(t(tx, 262, '= frequency ÷ class width', { size: 20, weight: 700 }));
o.push(t(tx, 316, 'A bar of width 10 that', { size: 18 }), t(tx, 342, 'represents 24 has density', { size: 18 }));
o.push(t(tx, 376, '24 ÷ 10 = 2.4', { size: 22, weight: 700, fill: C.rust }));
o.push(t(tx, 430, 'Bars touch. The area of a bar', { size: 17, fill: C.muted }), t(tx, 454, 'represents the frequency.', { size: 17, fill: C.muted }));
export const figures = [fig('01-histogram-frequency-density', '## Histograms (Higher tier only)',
  svg(W, 560, 'Histograms use frequency density (Higher)', o.join('\n')),
  'A histogram bar of class width 10 and height 2.4 on a frequency density axis, with area 24 representing the frequency, and the rule frequency density = frequency divided by class width.',
  'Higher tier only: frequency density = frequency ÷ class width, so a bar of width 10 that represents a frequency of 24 has height 2.4 and area 24.')];
