// Edexcel IGCSE Mathematics A (4MA1) 6.3 (Higher): tree diagram without replacement, 5 red and 2 blue, two taken (notes: P(both blue) = 2/7 x 1/6 = 1/21).
import { assert, C, svg, t, line, circle, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-probability';

const frac = (n, d) => [n, d];
// exact check with integer arithmetic over 42
const P = { RR: [5 * 4, 7 * 6], RB: [5 * 2, 7 * 6], BR: [2 * 5, 7 * 6], BB: [2 * 1, 7 * 6] };
assert.equal(Object.values(P).reduce((s, [n]) => s + n, 0), 42);
assert.equal(P.BB[0] / P.BB[1], 1 / 21);
const o = [];
const root = [70, 355];
const L1 = [[300, 240, 'R', '5/7'], [300, 470, 'B', '2/7']];
const L2 = [[560, 175, 'R', '4/6', 'RR'], [560, 305, 'B', '2/6', 'RB'], [560, 405, 'R', '5/6', 'BR'], [560, 535, 'B', '1/6', 'BB']];
const out = { RR: ['5/7 × 4/6 = 10/21', false], RB: ['5/7 × 2/6 = 5/21', false], BR: ['2/7 × 5/6 = 5/21', false], BB: ['2/7 × 1/6 = 1/21', true] };
const node = (x, y, s, hi = false) => circle(x, y, 22, hi ? C.mustard : '#ffffff', C.ink, 3) + t(x, y + 7, s, { size: 20, weight: 700, anchor: 'middle' });
o.push(t(450, 118, 'Higher tier only: 5 red and 2 blue, two taken without replacement', { size: 19, weight: 700, anchor: 'middle', fill: C.olive }));
L1.forEach(([x, y, s, p], i) => {
  o.push(line(root[0] + 22, root[1], x - 22, y, C.ink, 3));
  const mx = (root[0] + x) / 2, my = (root[1] + y) / 2;
  o.push(t(mx - (i ? 12 : 4), my + (i ? 30 : -14), p, { size: 18, weight: 700, anchor: 'end', fill: C.tealDark }));
});
L2.forEach(([x, y, s, p, key], j) => {
  const parent = L1[j < 2 ? 0 : 1];
  o.push(line(parent[0] + 22, parent[1], x - 22, y, key === 'BB' ? C.rust : C.ink, key === 'BB' ? 5 : 3));
  const mx = (parent[0] + x) / 2, my = (parent[1] + y) / 2;
  const up = j % 2 === 0;
  o.push(t(mx + (up ? -4 : 6), my + (up ? -12 : 26), p, { size: 18, weight: 700, anchor: up ? 'end' : 'start', fill: C.tealDark }));
  o.push(node(x, y, s, key === 'BB'));
  o.push(t(x + 44, y + 7, out[key][0], { size: 18, weight: out[key][1] ? 700 : 400, fill: out[key][1] ? C.rust : C.ink }));
});
L1.forEach(([x, y, s]) => o.push(node(x, y, s)));
o.push(node(root[0], root[1], '•'));
o.push(t(450, 600, 'Multiply along the branches. After one blue is taken, 6 are left and 1 is blue: P(both blue) = 1/21.', { size: 16, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-tree-without-replacement', '## Without replacement (Higher tier only)',
  svg(W, 630, 'Tree diagram without replacement (Higher)', o.join('\n')),
  'A tree diagram for taking two items without replacement from 5 red and 2 blue. First branches R 5/7 and B 2/7. After a red the second branches are R 4/6 and B 2/6; after a blue they are R 5/6 and B 1/6. The outcomes are RR 10/21, RB 5/21, BR 5/21 and BB 1/21.',
  'Higher tier only: with 5 red and 2 blue taken without replacement, P(both blue) = 2/7 × 1/6 = 2/42 = 1/21; each pair of branches adds to 1.')];
