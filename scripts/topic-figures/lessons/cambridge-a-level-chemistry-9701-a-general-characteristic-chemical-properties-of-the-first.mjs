// Figure for Cambridge A Level Chemistry 9701, Characteristic properties of the first row transition elements: complex shapes (notes table).
import { C, t, tc, atomAt, arm, finish, rect } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-general-characteristic-chemical-properties-of-the-first';
function shape(o, cx, cy, arms) {
  arms.forEach(([dx, dy, k]) => arm(o, cx, cy, dx, dy, k, 20, 15));
  arms.forEach(([dx, dy]) => atomAt(o, cx + dx, cy + dy, 'L', { r: 15, size: 16 }));
  atomAt(o, cx, cy, 'M', { r: 20, size: 20, fill: '#fbf1d2' });
}
function fig() {
  const o = [];
  const P = [
    ['linear', '2', '180°', '[Ag(NH₃)₂]⁺', [[-72, 0, 'plain'], [72, 0, 'plain']]],
    ['square planar', '4', '90°', '[Pt(NH₃)₂Cl₂]', [[-72, 0, 'plain'], [72, 0, 'plain'], [0, -72, 'plain'], [0, 72, 'plain']]],
    ['tetrahedral', '4', '109.5°', '[CuCl₄]²⁻, [CoCl₄]²⁻', [[0, -72, 'plain'], [-62, 42, 'plain'], [64, 26, 'wedge'], [10, 72, 'hash']]],
    ['octahedral', '6', '90°', '[Cu(H₂O)₆]²⁺, [Co(H₂O)₆]²⁺', [[0, -72, 'plain'], [0, 72, 'plain'], [-70, 14, 'plain'], [70, 14, 'plain'], [36, 50, 'wedge'], [-36, -44, 'hash']]],
  ];
  P.forEach((p, i) => {
    const x = 50 + i * 205;
    o.push(rect(x, 110, 190, 400, '#ffffff', C.panelEdge, 2.5, 14));
    shape(o, x + 95, 230, p[4]);
    o.push(tc(x + 95, 360, p[0], { size: 19, weight: 700, fill: C.tealDark }));
    o.push(tc(x + 95, 394, 'coordination no. ' + p[1], { size: 15.5 }));
    o.push(tc(x + 95, 422, 'angle ' + p[2], { size: 16, weight: 700, fill: C.rust }));
    o.push(tc(x + 95, 462, p[3].split(', ')[0], { size: 14.5, fill: C.muted }));
    if (p[3].includes(', ')) o.push(tc(x + 95, 484, p[3].split(', ')[1], { size: 14.5, fill: C.muted }));
  });
  return finish(o, 520, 'Shapes of complex ions', ['M = central metal ion, L = ligand; each line is a ligand–metal bond. Plain lines lie in the plane of the page, wedges come towards you and hashed lines go away.']);
}
export const figures = [{ name: '01-complex-shapes', after: '## Shapes and bond angles', svg: fig(),
  alt: 'Four complex shapes: linear, coordination number 2, 180 degrees, [Ag(NH3)2]+; square planar, coordination number 4, 90 degrees, [Pt(NH3)2Cl2]; tetrahedral, coordination number 4, 109.5 degrees, [CuCl4]2- and [CoCl4]2-; octahedral, coordination number 6, 90 degrees, [Cu(H2O)6]2+ and [Co(H2O)6]2+.',
  caption: 'Shapes of complex ions: linear (CN 2, 180°), square planar (CN 4, 90°), tetrahedral (CN 4, 109.5°) and octahedral (CN 6, 90°).' }];
