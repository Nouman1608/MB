// Figures for Cambridge O Level Physics 5054, Electric circuits (4.3). Rules only, no worked numbers.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';
import { wire, res, cellV } from '../cambridge-o-level-physics-helpers.mjs';

export const slug = 'cambridge-o-level-physics-5054-electric-circuits';
const W = 900;

function rules() {
  const o = [];
  o.push(panel(30, 100, 410, 420));
  o.push(panel(460, 100, 410, 420));
  o.push(t(235, 140, 'Series', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(665, 140, 'Parallel', { size: 24, weight: 700, anchor: 'middle' }));
  // series loop
  o.push(wire([[70, 190], [400, 190], [400, 330], [70, 330], [70, 190]]));
  o.push(res(180, 190, false), res(300, 190, false));
  o.push(cellV(70, 260));
  o.push(t(180, 166, 'R₁', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(300, 166, 'R₂', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(arrow(326, 168, 376, 168, { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(t(351, 156, 'I', { size: 19, weight: 700, fill: C.rust, anchor: 'middle', italic: true }));
  // parallel loop
  o.push(wire([[500, 190], [830, 190], [830, 330], [500, 330], [500, 190]]));
  o.push(wire([[640, 190], [640, 330]]));
  o.push(res(640, 260, true), res(740, 260, true));
  o.push(wire([[740, 190], [740, 330]]));
  o.push(res(640, 260, true), res(740, 260, true));
  o.push(cellV(500, 260));
  o.push(dot(640, 190, C.ink, 5), dot(740, 190, C.ink, 5), dot(640, 330, C.ink, 5), dot(740, 330, C.ink, 5));
  o.push(t(612, 264, 'R₁', { size: 19, weight: 700, anchor: 'end' }));
  o.push(t(768, 264, 'R₂', { size: 19, weight: 700 }));
  o.push(arrow(540, 168, 590, 168, { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(t(565, 156, 'I', { size: 19, weight: 700, fill: C.rust, anchor: 'middle', italic: true }));
  o.push(arrow(662, 210, 662, 238, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(arrow(762, 210, 762, 238, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(t(678, 226, 'I₁', { size: 16, weight: 700, fill: C.rust, italic: true }));
  o.push(t(778, 226, 'I₂', { size: 16, weight: 700, fill: C.rust, italic: true }));
  // rules
  const rowsS = [['Current', 'same everywhere'], ['P.d.', 'shares add to the supply p.d.'], ['Resistance', 'R = R₁ + R₂ + …'], ['Add a resistor', 'total R rises, current falls']];
  const rowsP = [['Current', 'branch currents add to the total'], ['P.d.', 'same across every branch'], ['Resistance', '1/R = 1/R₁ + 1/R₂'], ['Add a branch', 'total R falls, supply current rises']];
  rowsS.forEach(([a, b], i) => { o.push(t(50, 410 + i * 28, a, { size: 17, weight: 700, fill: C.tealDark })); o.push(t(184, 410 + i * 28, b, { size: 17 })); });
  rowsP.forEach(([a, b], i) => { o.push(t(480, 410 + i * 28, a, { size: 17, weight: 700, fill: C.tealDark })); o.push(t(614, 410 + i * 28, b, { size: 17 })); });
  return svg(W, 560, 'Series and parallel circuits: the rules', o.join('\n'));
}

export const figures = [
  { name: '01-series-parallel-rules', after: '## 4.3.2 Series and parallel rules', svg: rules(),
    alt: 'Two circuit diagrams side by side. In the series circuit a cell, R1 and R2 are in one loop: the current is the same everywhere, the p.d. shares add to the supply, and R equals R1 plus R2. In the parallel circuit R1 and R2 are on separate branches: branch currents I1 and I2 add to the total current I, the p.d. is the same across each branch, and one over R equals one over R1 plus one over R2.',
    caption: 'Series: same current, p.d.s add. Parallel: same p.d., currents add.' },
];

