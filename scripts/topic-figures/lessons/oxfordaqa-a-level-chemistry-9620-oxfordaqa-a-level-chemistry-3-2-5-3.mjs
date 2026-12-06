// Figure for OxfordAQA A-level Chemistry 9620, 3.2.5.3 Shapes of complex ions: the four shapes with co-ordination number, angle and example.
import { C, t, tc, rect, finish, atomAt, arm, card } from './_oxa-chem-g3-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-2-5-3';
function fig() {
  const o = [];
  const defs = [
    { x: 50, y: 110, name: 'Octahedral', info: 'Co-ordination number 6, 90°', ex: '[Fe(H₂O)₆]^2+^',
      arms: [[0, -70, 'plain'], [0, 70, 'plain'], [-72, 0, 'plain'], [72, 0, 'plain'], [-36, 46, 'wedge'], [36, -46, 'hash']] },
    { x: 465, y: 110, name: 'Tetrahedral', info: 'Co-ordination number 4, 109.5°', ex: '[CuCl₄]^2−^',
      arms: [[0, -66, 'plain'], [-60, 40, 'plain'], [60, 40, 'wedge'], [52, -16, 'hash']] },
    { x: 50, y: 420, name: 'Square planar', info: 'Co-ordination number 4, 90°', ex: '[Pt(NH₃)₂Cl₂]',
      arms: [[0, -66, 'plain'], [0, 66, 'plain'], [-66, 0, 'plain'], [66, 0, 'plain']] },
    { x: 465, y: 420, name: 'Linear', info: 'Co-ordination number 2, 180°', ex: '[Ag(NH₃)₂]^+^',
      arms: [[-72, 0, 'plain'], [72, 0, 'plain']] },
  ];
  for (const d of defs) {
    card(o, d.x, d.y, 385, 290, d.name, '#ffffff', C.tealDark);
    const cx = d.x + 192, cy = d.y + 140;
    for (const [dx, dy, k] of d.arms) arm(o, cx, cy, dx, dy, k);
    for (const [dx, dy] of d.arms) atomAt(o, cx + dx, cy + dy, 'L', { r: 14, size: 17 });
    atomAt(o, cx, cy, 'M', { r: 19, fill: C.mustard, size: 20 });
    o.push(tc(d.x + 192, d.y + 252, d.info, { size: 17 }));
    o.push(tc(d.x + 192, d.y + 276, 'e.g. ' + d.ex, { size: 17, weight: 700, fill: C.tealDark }));
  }
  return finish(o, 710, 'Shapes of complex ions', ['L = ligand, M = metal ion. A plain line is in the plane of the paper, a solid wedge is towards you and a dashed line is away from you. Large Cl^−^ ligands give four co-ordinate (tetrahedral) complexes; small H₂O and NH₃ ligands give six (octahedral). Cisplatin is the cis isomer of the square planar [Pt(NH₃)₂Cl₂].']);
}
export const figures = [{ name: '01-four-shapes', after: '## Step 2: match the co-ordination number to a shape', svg: fig(),
  alt: 'Four panels showing the shapes of complex ions with a metal ion M at the centre and ligands L. Octahedral: co-ordination number 6, 90 degrees, for example [Fe(H2O)6]2+. Tetrahedral: co-ordination number 4, 109.5 degrees, for example [CuCl4]2-. Square planar: co-ordination number 4, 90 degrees, for example [Pt(NH3)2Cl2]. Linear: co-ordination number 2, 180 degrees, for example [Ag(NH3)2]+.',
  caption: 'The four shapes of complex ions: octahedral (6, 90°), tetrahedral (4, 109.5°), square planar (4, 90°) and linear (2, 180°).' }];
