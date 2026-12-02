// Giant metallic lattice and the sea of delocalised electrons (0620 2.7, Supplement).
import { C, t, rect, panel, circ, line, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-metallic-bonding';
function fig() {
  const o = [];
  o.push(panel(40, 100, 480, 470));
  o.push(t(280, 136, 'Metallic bonding (Extended)', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const x0 = 210, y0 = 210, sp = 64;
  // delocalised electrons first (between ions)
  const ex = [[0.5, 0.5], [1.5, 0.5], [2.5, 0.5], [3.5, 0.5], [0.5, 1.5], [1.5, 1.5], [2.5, 1.5], [3.5, 1.5], [0.5, 2.5], [1.5, 2.5], [2.5, 2.5], [3.5, 2.5], [0.5, 3.5], [1.5, 3.5], [2.5, 3.5], [3.5, 3.5]];
  const jit = [[4, -5], [-6, 3], [5, 6], [-3, -6], [6, 2], [-5, -4], [2, 6], [-6, 5], [3, -6], [-4, 4], [6, -3], [-2, -6], [5, 5], [-6, -3], [4, 6], [-5, 2]];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    o.push(circ(x0 + c * sp, y0 + r * sp, 22, C.teal, C.ink, 2.5));
    o.push(t(x0 + c * sp, y0 + r * sp + 8, '+', { size: 26, weight: 700, anchor: 'middle' }));
  }
  ex.forEach(([a, b], i) => o.push(circ(x0 + a * sp + jit[i][0], y0 + b * sp + jit[i][1], 6, C.blue, C.ink, 1.5)));
  // labels with leaders (outside the grid)
  o.push(line(166, y0, x0 - 22, y0, C.tealDark, 2));
  o.push(t(158, y0 - 12, 'positive', { size: 16, weight: 700, anchor: 'end' }));
  o.push(t(158, y0 + 8, 'ions', { size: 16, weight: 700, anchor: 'end' }));
  o.push(line(166, y0 + 3.5 * sp + 5, x0 + 28, y0 + 3.5 * sp + 5, C.blue, 2));
  o.push(t(158, y0 + 3.5 * sp - 4, 'delocalised', { size: 16, weight: 700, anchor: 'end', fill: C.blue }));
  o.push(t(158, y0 + 3.5 * sp + 16, 'electrons', { size: 16, weight: 700, anchor: 'end', fill: C.blue }));
  wtext(o, 280, 500, 'The bond is the electrostatic attraction between the positive ions in a giant metallic lattice and a ‘sea’ of delocalised electrons.', 420, { size: 16, anchor: 'middle' });
  // right: properties
  o.push(rect(540, 100, 320, 210, C.tealLight, C.tealDark, 2.5, 14));
  o.push(t(560, 136, 'Electrical conductivity', { size: 19, weight: 700, fill: C.tealDark }));
  wtext(o, 560, 166, 'Delocalised electrons are free to move through the lattice and carry charge. It works in solid and molten metal.', 280, { size: 16 });
  o.push(rect(540, 330, 320, 240, C.cream, C.olive, 2.5, 14));
  o.push(t(560, 366, 'Malleable and ductile', { size: 19, weight: 700, fill: C.olive }));
  wtext(o, 560, 396, 'Layers of positive ions slide over each other. The delocalised electrons move with them, so the attraction is maintained and the metal changes shape instead of breaking.', 280, { size: 16 });
  o.push(t(840, 136, 'Extended', { size: 15, weight: 700, anchor: 'end', fill: C.olive })); o.push(t(840, 366, 'Extended', { size: 15, weight: 700, anchor: 'end', fill: C.olive }));
  return done(o, 600, 'The model of metallic bonding');
}
export const figures = [{
  name: '01-metallic-lattice', after: '## How to draw the structure', svg: fig(),
  alt: 'A grid of positive ions in regular layers with small delocalised electrons between them, not attached to any one ion. Metallic bonding is the electrostatic attraction between the positive ions in a giant metallic lattice and a sea of delocalised electrons. The delocalised electrons carry charge so metals conduct in the solid and molten state. Layers of positive ions slide over each other while the electrons move with them, so the attraction is maintained and the metal is malleable and ductile. Extended content.',
  caption: 'Positive ions in layers in a sea of delocalised electrons explain conductivity and malleability (Extended).' }];
