// Forward pass through a 2-2-1 network, inputs (1, 2) (notes: "Forward pass reminder").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, ctext, arr } from '../_oxa-cs-helpers.mjs';
export const slug = 'oxfordaqa-a-level-computer-science-9645-creating-artificially-intelligent-systems';
const relu = (v) => Math.max(0, v);
const [x1, x2] = [1, 2];
const h1 = relu(0.5 * x1 + 0.25 * x2 + 0), h2 = relu(-1 * x1 + 1 * x2 + 0.5), out = 2 * h1 + 1 * h2 - 1;
assert.equal(h1, 1); assert.equal(h2, 1.5); assert.equal(out, 2.5);
const circ = (cx, cy, l1, l2, fill, edge) => `<circle cx="${cx}" cy="${cy}" r="44" fill="${fill}" stroke="${edge}" stroke-width="3"/>` + t(cx, cy - (l2 ? 4 : -6), l1, { size: 18, weight: 700, anchor: 'middle' }) + (l2 ? t(cx, cy + 18, l2, { size: 15, anchor: 'middle' }) : '');
const lab = (x, y, s, col = C.ink) => `<text x="${x}" y="${y}" font-size="17" font-weight="700" fill="${col}" text-anchor="middle" stroke="${C.bg}" stroke-width="6" paint-order="stroke">${s}</text>`;
const I1 = [130, 230], I2 = [130, 420], H1 = [450, 230], H2 = [450, 420], O = [770, 325];
const edge = (a, b, r = 46) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy); return arr(a[0] + dx / d * r, a[1] + dy / d * r, b[0] - dx / d * (r + 6), b[1] - dy / d * (r + 6), { w: 2.5 }); };
let b = '';
b += t(130, 140, 'Input layer', { size: 18, weight: 700, anchor: 'middle', fill: C.muted });
b += t(450, 140, 'Hidden layer', { size: 18, weight: 700, anchor: 'middle', fill: C.muted });
b += t(770, 140, 'Output layer', { size: 18, weight: 700, anchor: 'middle', fill: C.muted });
[[I1, H1], [I1, H2], [I2, H1], [I2, H2], [H1, O], [H2, O]].forEach(([a, c]) => { b += edge(a, c); });
b += circ(...I1, 'x1 = 1', '', C.tealLight, C.tealDark) + circ(...I2, 'x2 = 2', '', C.tealLight, C.tealDark);
b += circ(...H1, 'H1', '= 1.0', C.cream, C.olive) + circ(...H2, 'H2', '= 1.5', C.cream, C.olive);
b += circ(...O, 'Output', '= 2.5', '#f6e3d6', C.rust);
// weight labels, placed near the source end of each line
b += lab(290, 214, '0.5');
b += lab(172, 306, '-1');
b += lab(176, 366, '0.25');
b += lab(290, 446, '1');
b += lab(610, 268, '2');
b += lab(610, 396, '1');
b += ctext(450, 500, 'Bias: H1 0, H2 0.5, output -1.  Hidden nodes output the total if positive, otherwise 0.', { size: 16, fill: C.muted });
b += ctext(450, 536, 'H1 = 0.5 x 1 + 0.25 x 2 = 1.0', { size: 17, weight: 700 });
b += ctext(450, 566, 'H2 = -1 x 1 + 1 x 2 + 0.5 = 1.5', { size: 17, weight: 700 });
b += ctext(450, 596, 'Output = 2 x 1.0 + 1 x 1.5 - 1 = 2.5', { size: 17, weight: 700 });
export const figures = [{
  name: '01-forward-pass',
  after: '## What a neural network is',
  svg: svg(W, 636, 'Forward pass: inputs (1, 2)', b),
  alt: 'A network with two input nodes, two hidden nodes and one output node. Inputs are 1 and 2. Hidden node H1 has weights 0.5 and 0.25 and gives 1.0. Hidden node H2 has weights minus 1 and 1, bias 0.5, and gives 1.5. The output has weights 2 and 1 and bias minus 1, giving 2.5.',
  caption: 'Forward pass for inputs (1, 2): H1 = 1.0, H2 = 1.5 and the output is 2 x 1.0 + 1 x 1.5 - 1 = 2.5.',
}];
