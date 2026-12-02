// Figure for AQA GCSE Chemistry 8462, Metallic bonding: positive ions in a sea of delocalised electrons.
import { C, t, tc, circ, eDot, card, lines, tableRows, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-metallic-bonding';
function fig() {
  const o = []; const y0 = 100, h = 450;
  card(o, 50, y0, 420, h, 'Metallic bonding', C.tealLight, C.tealDark);
  const xs = [105, 195, 285, 375], ys = [190, 270, 350];
  const el = [[150, 150], [240, 150], [330, 150], [150, 230], [240, 230], [330, 230], [150, 310], [240, 310], [330, 310], [150, 390], [240, 390], [330, 390], [105, 230], [195, 310], [285, 230], [375, 310], [195, 150], [285, 390]];
  el.forEach(([x, y]) => o.push(eDot(x, y, C.blue)));
  ys.forEach((y) => xs.forEach((x) => { o.push(circ(x, y, 20, '#f3d9c8', C.rust, 3)); o.push(tc(x, y + 9, '+', { size: 26, weight: 700, fill: C.rust })); }));
  o.push(circ(80, 450, 12, '#f3d9c8', C.rust, 2.5)); o.push(tc(80, 458, '+', { size: 17, weight: 700, fill: C.rust })); o.push(t(100, 456, 'positive metal ion', { size: 15 }));
  o.push(eDot(280, 450, C.blue)); o.push(t(294, 456, 'delocalised electron', { size: 15 }));
  lines(o, 70, 494, ['Strong electrostatic attraction between the ions and the delocalised electrons.'], 370, { size: 15, lh: 1.3 });
  const y = tableRows(o, ['Metal', 'Electrons', 'Ion'], [120, 130, 100], [['Sodium', '1', 'Na⁺'], ['Potassium', '1', 'K⁺'], ['Magnesium', '2', 'Mg²⁺'], ['Calcium', '2', 'Ca²⁺'], ['Aluminium', '3', 'Al³⁺']], { x0: 500, y0: 104, size: 17 });
  lines(o, 500, y + 22, ['Electrons = delocalised electrons per atom. The structure is neutral overall: the negative charge of the electrons equals the positive charge of the ions.'], 350, { size: 15, lh: 1.35 });
  return finish(o, y0 + h, 'Metallic bonding', ['Metals are giant structures of atoms in a regular pattern. The outer-shell electrons are delocalised and free to move through the whole structure.']);
}
export const figures = [{
  name: '01-metallic-bonding-model', after: '## Where the delocalised electrons come from', svg: fig(),
  alt: 'Left: a regular grid of positive metal ions surrounded by small dots for delocalised electrons, with strong electrostatic attraction between the ions and the electrons. Right: a table of delocalised electrons per atom and the ion left behind. Sodium 1, Na+. Potassium 1, K+. Magnesium 2, Mg2+. Calcium 2, Ca2+. Aluminium 3, Al3+. The structure is neutral overall because the negative charge of the electrons equals the positive charge of the ions.',
  caption: 'Metallic bonding: positive ions in a regular pattern with delocalised electrons; the structure is neutral overall.' }];
