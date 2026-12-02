// Figure for AQA GCSE Chemistry 8462, Volumes of gases (HT only): mass, moles and gas volume.
import { C, t, tc, rect, arrow, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-volumes-of-gases';
function fig() {
  const o = []; const w = 220, h = 130, y = 190, xs = [50, 340, 630];
  const items = [['Mass', 'in g', '4.4 g of CO₂'], ['Moles', 'in mol', '0.10 mol'], ['Gas volume', 'in dm³', '2.4 dm³']];
  const cols = [[C.tealLight, C.tealDark], [C.cream, C.olive], ['#dfe9f6', C.blue]];
  xs.forEach((x, i) => {
    o.push(rect(x, y, w, h, cols[i][0], cols[i][1], 3, 14));
    o.push(tc(x + w / 2, y + 44, items[i][0], { size: 24, weight: 700, fill: cols[i][1] })); o.push(tc(x + w / 2, y + 72, items[i][1], { size: 17 }));
    o.push(tc(x + w / 2, y + 108, 'e.g. ' + items[i][2], { size: 16, weight: 700 }));
  });
  const up = (x1, x2, s) => { o.push(arrow(x1, 170, x2, 170, { color: C.tealDark, marker: 'ahT', w: 4 })); o.push(tc((x1 + x2) / 2, 146, s, { size: 18, weight: 700, fill: C.tealDark })); };
  const dn = (x1, x2, s) => { o.push(arrow(x1, 342, x2, 342, { color: C.rust, marker: 'ahR', w: 4 })); o.push(tc((x1 + x2) / 2, 376, s, { size: 18, weight: 700, fill: C.rust })); };
  up(275, 335, '÷ Mᵣ'); up(565, 625, '× 24'); dn(335, 275, '× Mᵣ'); dn(625, 565, '÷ 24');
  o.push(rect(50, 410, 800, 86, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 444, 'One mole of any gas has a volume of 24 dm³ at room temperature and pressure', { size: 17, weight: 700 }));
  o.push(t(70, 474, '(20 °C and 1 atmosphere). 4.4 ÷ 44 = 0.10 mol, and 0.10 × 24 = 2.4 dm³.', { size: 17 }));
  return finish(o, 496, 'Mass, moles and gas volume (Higher tier only)', ['Equal amounts in moles of gases occupy the same volume under the same conditions of temperature and pressure.']);
}
export const figures = [{
  name: '01-mass-moles-gas-volume', after: '## From mass to volume', svg: fig(),
  alt: 'Higher tier only. Three boxes in a row: mass in grams, moles, and gas volume in dm³. Arrows above run left to right: divide by Mᵣ to go from mass to moles, and multiply by 24 to go from moles to volume. Arrows below run right to left: divide by 24 and multiply by Mᵣ. Example: 4.4 g of CO₂ is 0.10 mol, which is 2.4 dm³. One mole of any gas has a volume of 24 dm³ at room temperature and pressure, 20 °C and 1 atmosphere.',
  caption: 'Mass, moles and gas volume (Higher tier only): 4.4 g of CO₂ is 0.10 mol, which is 2.4 dm³.' }];
