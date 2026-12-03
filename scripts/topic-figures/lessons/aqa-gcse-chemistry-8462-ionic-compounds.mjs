// Figure for AQA GCSE Chemistry 8462, Ionic compounds: a 2D slice of the sodium chloride lattice.
import { C, t, tc, circ, card, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-ionic-compounds';
function fig() {
  const o = []; const y0 = 100, h = 440;
  card(o, 50, y0, 450, h, 'Sodium chloride: a 2D slice of the lattice', C.tealLight, C.tealDark);
  const gx = 120, gy = 200, d = 80;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const x = gx + c * d, y = gy + r * d, pos = (r + c) % 2 === 0;
    if (pos) { o.push(circ(x, y, 18, '#f3d9c8', C.rust, 3)); o.push(tc(x, y + 9, '+', { size: 26, weight: 700, fill: C.rust })); }
    else { o.push(circ(x, y, 28, '#dfe9f6', C.blue, 3)); o.push(tc(x, y + 9, '−', { size: 26, weight: 700, fill: C.blue })); }
  }
  o.push(circ(110, 490, 12, '#f3d9c8', C.rust, 2.5)); o.push(t(130, 496, 'Na⁺ (smaller)', { size: 16 }));
  o.push(circ(290, 490, 18, '#dfe9f6', C.blue, 2.5)); o.push(t(316, 496, 'Cl⁻ (larger)', { size: 16 }));
  card(o, 530, y0, 320, h, 'Ionic compounds', C.cream, C.olive);
  let y = y0 + 66;
  const rows = [['Giant lattice', 'A regular, repeating pattern of alternating positive and negative ions.'], ['Held together by', 'Strong electrostatic forces between oppositely charged ions, in all directions.'], ['In 3D', 'Each ion has six neighbours of the opposite charge. The slice shows four.'], ['Ratio', '1 : 1, so the empirical formula is NaCl. There are no molecules.']];
  rows.forEach(([a, b]) => { y = lines(o, 550, y, [[a, { weight: 700, fill: C.olive }], b], 285, { size: 16, lh: 1.35 }) + 12; });
  return finish(o, y0 + h, 'The sodium chloride lattice', ['The ions alternate in a regular pattern. The formula shows the simplest whole-number ratio of ions, not a molecule.']);
}
export const figures = [{
  name: '01-sodium-chloride-lattice', after: '## The sodium chloride models', svg: fig(),
  alt: 'Left: a 2D slice of the sodium chloride lattice, a 4 by 4 grid of alternating small positive sodium ions and larger negative chloride ions. Right: ionic compounds form a giant lattice, a regular repeating pattern of alternating positive and negative ions, held together by strong electrostatic forces between oppositely charged ions in all directions. In 3D each ion has six neighbours of the opposite charge, the slice shows four. The ratio is 1 to 1, so the empirical formula is NaCl and there are no molecules.',
  caption: 'Sodium chloride: alternating Na⁺ and Cl⁻ ions in a regular lattice, ratio 1 : 1.' }];
