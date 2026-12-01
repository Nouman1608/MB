// AQA GCSE Physics 8463, Changes of state and the particle model (4.3.1). Particle arrangements and the five changes of state.
import { svg, t, arrow } from '../style.mjs';
import { C, box } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-changes-of-state-and-the-particle-model';

const circ = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="${C.teal}" stroke="${C.tealDark}" stroke-width="2.5"/>`;

function states() {
  const o = [];
  const bx = [40, 350, 660], bw = 200, by = 110, bh = 170;
  const names = ['Solid', 'Liquid', 'Gas'];
  const dens = ['High density', 'High density', 'Very low density'];
  const desc = ['touching, regular, fixed positions', 'touching, irregular, moving past', 'far apart, random'];
  for (let i = 0; i < 3; i++) {
    o.push(box(bx[i], by, bw, bh, '#ffffff', C.panelEdge));
    o.push(t(bx[i] + bw / 2, by - 12, names[i], { size: 22, weight: 700, anchor: 'middle' }));
    o.push(t(bx[i] + bw / 2, by + bh + 26, desc[i], { size: 15, anchor: 'middle', fill: C.muted }));
    o.push(t(bx[i] + bw / 2, by + bh + 48, dens[i], { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
  }
  // solid: regular grid
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) o.push(circ(bx[0] + 28 + c * 29, by + 26 + r * 29));
  // liquid: touching, irregular (fixed offsets)
  const jit = [[0, 2], [-3, 4], [2, -3], [3, 1], [-2, -2], [1, 3]];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
    const j = jit[(r * 6 + c * 5 + r) % 6];
    o.push(circ(bx[1] + 28 + c * 29 + j[0] + (r % 2) * 5 - 3, by + 26 + r * 29 + j[1] * 0.8));
  }
  // gas: few, spread out
  const g = [[30, 32], [100, 24], [165, 55], [55, 95], [125, 112], [170, 140], [40, 148]];
  for (const [x, y] of g) o.push(circ(bx[2] + x, by + y));
  // arrows between boxes
  for (let i = 0; i < 2; i++) {
    const a = bx[i] + bw + 10, b = bx[i + 1] - 10;
    o.push(arrow(a, by + 62, b, by + 62, { color: C.rust, marker: 'ahR', w: 3.5 }));
    o.push(arrow(b, by + 112, a, by + 112, { color: C.blue, marker: 'ah', w: 3.5 }));
  }
  const lab = (x, y, s, col) => t(x, y, s, { size: 15, weight: 700, anchor: 'middle', fill: col });
  o.push(lab(295, by + 44, 'Melting', C.rust)); o.push(lab(295, by + 140, 'Freezing', C.blue));
  o.push(lab(605, by + 22, 'Boiling /', C.rust)); o.push(lab(605, by + 42, 'evaporating', C.rust));
  o.push(lab(605, by + 134, 'Condensing', C.blue));
  // sublimation arc from solid to gas under the boxes
  o.push(`<path d="M140 ${by + bh + 64} Q450 ${by + bh + 190} 760 ${by + bh + 64}" fill="none" stroke="${C.olive}" stroke-width="3.5" marker-end="url(#ahO)"/>`);
  o.push(t(450, by + bh + 150, 'Sublimating: solid → gas directly', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(450, by + bh + 186, 'Mass is conserved in every change of state: the number of particles does not change.', { size: 16, anchor: 'middle', fill: C.muted }));
  return svg(900, 530, 'States of matter and changes of state', o.join('\n'));
}

export const figures = [
  { name: '01-states-and-changes', after: '## Changes of state', svg: states(),
    alt: 'Particle diagrams of a solid, a liquid and a gas. In the solid the particles touch in a regular pattern with fixed positions; in the liquid they touch but are irregular and move past each other; in the gas they are far apart and random. Arrows show melting and freezing between solid and liquid, boiling or evaporating and condensing between liquid and gas, and sublimating directly from solid to gas. Mass is conserved in every change of state.',
    caption: 'Particle arrangement in the three states and the five changes of state; mass is conserved in each change.' },
];
