// Figure for AQA GCSE Chemistry 8462, Properties of ionic compounds: when the ions can move.
import { C, t, tc, circ, arrow, card, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-properties-of-ionic-compounds';
const ion = (o, x, y, pos) => { o.push(circ(x, y, 14, pos ? '#f3d9c8' : '#dfe9f6', pos ? C.rust : C.blue, 2.5)); o.push(tc(x, y + 7, pos ? '+' : '−', { size: 20, weight: 700, fill: pos ? C.rust : C.blue })); };
function fig() {
  const o = []; const y0 = 100, w = 255, h = 420, xs = [50, 322, 595];
  const heads = [['Solid', C.tealLight, C.tealDark], ['Molten', '#f3d9c8', C.rust], ['In aqueous solution', '#dfe9f6', C.blue]];
  heads.forEach(([hd, fill, edge], i) => card(o, xs[i], y0, w, h, hd, fill, edge));
  // solid: fixed grid
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) ion(o, xs[0] + 62 + c * 66, y0 + 100 + r * 66, (r + c) % 2 === 0);
  // molten and solution: scattered ions with movement arrows
  const sc = [[60, 100, 1], [150, 120, 0], [210, 90, 1], [100, 180, 0], [190, 200, 1], [60, 250, 1], [140, 255, 0], [210, 270, 0]];
  [1, 2].forEach((k) => sc.forEach(([dx, dy, p]) => ion(o, xs[k] + dx, y0 + dy, !!p)));
  const res = [['Ions fixed in the lattice', 'Does not conduct'], ['Ions are free to move', 'Conducts'], ['Ions are free to move', 'Conducts']];
  res.forEach(([a, b], i) => {
    o.push(tc(xs[i] + w / 2, y0 + 336, a, { size: 17 }));
    o.push(tc(xs[i] + w / 2, y0 + 376, b, { size: 22, weight: 700, fill: heads[i][2] }));
  });
  return finish(o, y0 + h, 'When do ionic compounds conduct?', ['The particles that carry the charge are ions. Charge can flow only when the ions are free to move.']);
}
export const figures = [{
  name: '01-ionic-conduction-states', after: '## Electrical conductivity', svg: fig(),
  alt: 'Three panels showing positive and negative ions. Solid: ions fixed in a regular lattice, so the compound does not conduct. Molten: ions scattered and free to move, so it conducts. In aqueous solution: ions scattered and free to move, so it conducts.',
  caption: 'Ionic compounds conduct when molten or dissolved, because the ions are free to move; solid ionic compounds do not.' }];
