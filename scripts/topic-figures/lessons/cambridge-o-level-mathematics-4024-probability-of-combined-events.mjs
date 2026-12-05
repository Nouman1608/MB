// Cambridge O Level Mathematics 4024 8.3 Probability of combined events: tree with replacement, 4 red and 6 blue (notes method box).
import { assert, C, svg, panel, t, line, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-probability-of-combined-events';
export const notesAfter = '## Method box: a tree diagram';
export const needles = ['4 red, 6 blue', '0.16'];

const pR = 4 / 10, pB = 6 / 10;
const outcomes = [['RR', pR * pR], ['RB', pR * pB], ['BR', pB * pR], ['BB', pB * pB]].map(([k, v]) => [k, +v.toFixed(2)]);
assert.deepEqual(outcomes.map((o) => o[1]), [0.16, 0.24, 0.24, 0.36]);
assert.ok(near(outcomes.reduce((a, o) => a + o[1], 0), 1));
const o = [];
const root = [100, 360], l1 = [[380, 240], [380, 480]], l2 = [[640, 180], [640, 300], [640, 420], [640, 540]];
const lab = (x, y, s, o2 = {}) => t(x, y, s, { size: 20, weight: 700, ...o2 });
o.push(`<circle cx="${root[0]}" cy="${root[1]}" r="8" fill="${C.ink}"/>`);
const br1 = ['R', 'B'], pr = ['0.4', '0.6'];
l1.forEach((p, i) => {
  o.push(line(root[0], root[1], p[0], p[1], C.ink, 3.5));
  o.push(`<circle cx="${p[0]}" cy="${p[1]}" r="22" fill="${i === 0 ? C.tealLight : C.cream}" stroke="${C.ink}" stroke-width="2.5"/>` + t(p[0], p[1] + 7, br1[i], { size: 20, weight: 700, anchor: 'middle' }));
  o.push(lab((root[0] + p[0]) / 2 - 10, (root[1] + p[1]) / 2 + (i === 0 ? -22 : 36), pr[i], { anchor: 'middle', fill: C.rust }));
  [0, 1].forEach((j) => {
    const q = l2[i * 2 + j];
    o.push(line(p[0] + 22, p[1], q[0] - 8, q[1], C.ink, 3.5));
    o.push(lab((p[0] + q[0]) / 2 + 8, (p[1] + q[1]) / 2 + (j === 0 ? -14 : 28), pr[j], { anchor: 'middle', fill: C.rust }));
    o.push(`<circle cx="${q[0]}" cy="${q[1]}" r="8" fill="${C.ink}"/>`);
    const [k, v] = outcomes[i * 2 + j];
    o.push(t(q[0] + 24, q[1] + 7, `${k}  ${v.toFixed(2)}`, { size: 22, weight: 700 }));
  });
});
o.push(t(root[0], root[1] - 28, 'Start', { size: 17, anchor: 'middle', fill: C.muted }));
o.push(panel(60, 590, 780, 90));
o.push(t(450, 628, 'Multiply along each path: RR = 0.4 × 0.4 = 0.16,  RB = 0.4 × 0.6 = 0.24', { size: 19, anchor: 'middle' }));
o.push(t(450, 660, 'All four outcomes add up to 1:  0.16 + 0.24 + 0.24 + 0.36 = 1', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
export const figures = [fig('01-tree-with-replacement', '## Tree diagrams',
  svg(W, 710, 'Tree diagram with replacement', o.join('\n'), 'A bag with 4 red and 6 blue: two picks, replacing the first'),
  'A tree diagram for two picks with replacement from 4 red and 6 blue items. Each pick has probability 0.4 for red and 0.6 for blue. The four outcomes are RR 0.16, RB 0.24, BR 0.24 and BB 0.36, which add up to 1.',
  'Tree diagram with replacement (4 red, 6 blue): P(red) = 0.4 and P(blue) = 0.6 on every pick, giving RR 0.16, RB 0.24, BR 0.24 and BB 0.36.')];
