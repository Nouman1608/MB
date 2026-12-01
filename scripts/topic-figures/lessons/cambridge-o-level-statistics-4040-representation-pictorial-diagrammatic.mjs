// Figures for Cambridge O Level Statistics (4040), Representation: pictorial and diagrammatic (2.2).
// Data are the lesson's Worked example 4: 80 people and three newspapers A, B and C.
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';
import { tc } from '../o-level-statistics-helpers.mjs';

export const slug = 'cambridge-o-level-statistics-4040-representation-pictorial-diagrammatic';
const W = 900;
const x = 6; // solved: 62 + 3x = 80
const reg = { A: 20, B: 2 * x, C: 15, AB: 6, BC: 5, AC: 4, ABC: x, none: 12 };
const total = Object.values(reg).reduce((a, b) => a + b, 0);
if (62 + 3 * x !== 80 || total !== 80) throw new Error('venn total');
if (reg.A + reg.AB + reg.AC + reg.ABC !== 36 || reg.B + reg.AB + reg.BC + reg.ABC !== 29) throw new Error('A/B totals');

function venn() {
  const o = [];
  const R = 118;
  const c = { A: [340, 290], B: [500, 290], C: [420, 420] };
  const inside = (k, [px, py]) => Math.hypot(px - c[k][0], py - c[k][1]) < R;
  // label positions and the circles each must be inside (and not inside)
  const L = [
    ['A', 20, [272, 250], 'A'], ['B', 12, [568, 250], 'B'], ['C', 15, [420, 500], 'C'],
    ['AB', 6, [420, 232], 'AB'], ['AC', 4, [350, 365], 'AC'], ['BC', 5, [490, 365], 'BC'], ['ABC', 6, [420, 318], 'ABC'],
  ];
  L.forEach(([, , p, set]) => {
    ['A', 'B', 'C'].forEach((k) => { if (inside(k, p) !== set.includes(k)) throw new Error('label outside its region: ' + set); });
  });
  o.push(rect(60, 105, 780, 460, '#ffffff', C.ink, 3, 6));
  o.push(t(76, 134, 'All 80 people', { size: 17, weight: 700, fill: C.muted }));
  const fills = { A: '#b5d3cf', B: '#efdfa8', C: '#f0c4ae' };
  ['A', 'B', 'C'].forEach((k) => o.push(`<circle cx="${c[k][0]}" cy="${c[k][1]}" r="${R}" fill="${fills[k]}" fill-opacity="0.55" stroke="${C.ink}" stroke-width="3"/>`));
  o.push(t(c.A[0] - 120, c.A[1] - 106, 'A', { size: 26, weight: 700 }));
  o.push(t(c.B[0] + 100, c.B[1] - 106, 'B', { size: 26, weight: 700 }));
  o.push(t(c.C[0] + 100, c.C[1] + 112, 'C', { size: 26, weight: 700 }));
  L.forEach(([, v, p]) => o.push(tc(p[0], p[1] + 8, v, { size: 24, weight: 700, fill: v === 6 && p[1] === 318 ? C.rust : C.ink })));
  o.push(tc(750, 520, 'none: 12', { size: 22, weight: 700 }));
  o.push(t(650, 200, 'A: 20 + 6 + 4 + 6 = 36', { size: 15, fill: C.muted }));
  o.push(t(650, 224, 'B: 12 + 6 + 5 + 6 = 29', { size: 15, fill: C.muted }));
  o.push(t(650, 248, 'two papers: 6 + 5 + 4 = 15', { size: 15, fill: C.muted }));
  const n = note(60, 590, 780, [
    'All three: x = 6, so B only = 2x = 12. 20 + 12 + 15 + 6 + 5 + 4 + 6 + 12 = 80.',
  ], { head: false });
  o.push(n.svg);
  return svg(W, 590 + n.height + 36, 'Venn diagram with an unknown: three newspapers', o.join('\n'));
}

export const figures = [
  { name: '01-three-set-venn', after: '## Venn diagrams with an unknown', svg: venn(),
    alt: 'A three-circle Venn diagram of 80 people and newspapers A, B and C. A only 20, B only 12, C only 15, A and B only 6, B and C only 5, A and C only 4, all three 6, and none 12 outside the circles. Readers of A total 36, readers of B total 29, and 15 read exactly two papers.',
    caption: 'Solving 62 + 3x = 80 gives x = 6 reading all three papers, so B only is 12; the eight regions add to 80.' },
];
