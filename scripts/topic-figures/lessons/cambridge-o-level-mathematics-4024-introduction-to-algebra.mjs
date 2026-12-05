// Cambridge O Level Mathematics 4024 2.1 Introduction to algebra: substitution example set with p = -2, q = 5, r = -1 (notes).
import { assert, C, svg, panel, t, W, fig } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-introduction-to-algebra';
export const notesAfter = '## Sign rules for substitution';
export const needles = ['p = -2', 'q² − 4pr'];

const p = -2, q = 5, r = -1;
const rows = [
  ['p²', '(−2)²', p ** 2, 4],
  ['3pq', '3(−2)(5)', 3 * p * q, -30],
  ['p − q', '−2 − 5', p - q, -7],
  ['q² − 4pr', '25 − 4(−2)(−1) = 25 − 8', q * q - 4 * p * r, 17],
  ['pqr', '(−2)(5)(−1)', p * q * r, 10],
  ['2p³', '2(−8)', 2 * p ** 3, -16],
  ['(q − p) ÷ r', '7 ÷ (−1)', (q - p) / r, -7],
];
rows.forEach(([, , v, want]) => assert.equal(v, want));
const mn = (v) => String(v).replace('-', '−');
const o = [];
const x0 = 60, w = 780, rh = 62, y0 = 170;
const panelH = 120 + rows.length * rh;
o.push(panel(x0, 120, w, panelH));
o.push(t(x0 + 30, 165, 'With p = −2, q = 5 and r = −1', { size: 24, weight: 700, fill: C.tealDark }));
o.push(t(x0 + 40, y0 + 40, 'Expression', { size: 18, weight: 700, fill: C.muted }));
o.push(t(x0 + 280, y0 + 40, 'Substitute, in brackets', { size: 18, weight: 700, fill: C.muted }));
o.push(t(x0 + w - 40, y0 + 40, 'Value', { size: 18, weight: 700, fill: C.muted, anchor: 'end' }));
rows.forEach(([e, s, v], i) => {
  const y = y0 + 80 + i * rh;
  o.push(`<line x1="${x0 + 24}" y1="${y - 20}" x2="${x0 + w - 24}" y2="${y - 20}" stroke="${C.panelEdge}" stroke-width="2"/>`);
  o.push(t(x0 + 40, y + 22, e, { size: 24, weight: 700 }));
  o.push(t(x0 + 280, y + 22, s, { size: 24 }));
  o.push(t(x0 + w - 40, y + 22, mn(v), { size: 26, weight: 700, anchor: 'end', fill: C.olive }));
});
export const figures = [fig('01-substitution-set', '## Substitution: method',
  svg(W, 120 + panelH + 30, 'Substituting into expressions', o.join('\n'), 'Replace each letter by its value in brackets, then work it out'),
  'A table of seven expressions evaluated for p equals minus 2, q equals 5 and r equals minus 1: p squared is 4, 3pq is minus 30, p minus q is minus 7, q squared minus 4pr is 17, pqr is 10, 2p cubed is minus 16 and (q minus p) divided by r is minus 7.',
  'With p = −2, q = 5 and r = −1: p² = 4, 3pq = −30, p − q = −7, q² − 4pr = 17, pqr = 10, 2p³ = −16 and (q − p) ÷ r = −7.')];
