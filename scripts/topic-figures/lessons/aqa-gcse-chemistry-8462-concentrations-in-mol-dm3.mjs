// Figure for AQA GCSE Chemistry 8462, Concentrations in mol/dm3 (HT only): mass, moles and concentration.
import { C, t, tc, rect, arrow, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-concentrations-in-mol-dm3';
function fig() {
  const o = []; const w = 220, h = 100, y = 190, xs = [50, 340, 630];
  const items = [['Mass', 'in g'], ['Moles', 'in mol'], ['Concentration', 'in mol/dm³']];
  const cols = [[C.tealLight, C.tealDark], [C.cream, C.olive], ['#dfe9f6', C.blue]];
  xs.forEach((x, i) => { o.push(rect(x, y, w, h, cols[i][0], cols[i][1], 3, 14)); o.push(tc(x + w / 2, y + 46, items[i][0], { size: 24, weight: 700, fill: cols[i][1] })); o.push(tc(x + w / 2, y + 76, items[i][1], { size: 17 })); });
  const up = (x1, x2, s) => { o.push(arrow(x1, 170, x2, 170, { color: C.tealDark, marker: 'ahT', w: 4 })); o.push(tc((x1 + x2) / 2, 146, s, { size: 18, weight: 700, fill: C.tealDark })); };
  const dn = (x1, x2, s) => { o.push(arrow(x1, 312, x2, 312, { color: C.rust, marker: 'ahR', w: 4 })); o.push(tc((x1 + x2) / 2, 346, s, { size: 18, weight: 700, fill: C.rust })); };
  up(275, 335, '÷ Mᵣ'); up(565, 625, '÷ V');
  dn(335, 275, '× Mᵣ'); dn(625, 565, '× V');
  o.push(rect(630, 420, w, 80, '#f3d9c8', C.rust, 3, 14));
  o.push(tc(740, 456, 'Concentration', { size: 20, weight: 700, fill: C.rust })); o.push(tc(740, 482, 'in g/dm³', { size: 17 }));
  o.push(arrow(700, 296, 700, 414, { color: C.rust, marker: 'ahR', w: 4 })); o.push(t(682, 360, '× Mᵣ', { size: 18, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(arrow(780, 414, 780, 296, { color: C.tealDark, marker: 'ahT', w: 4 })); o.push(t(798, 360, '÷ Mᵣ', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(rect(50, 420, 540, 80, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 454, 'V = volume in dm³ = volume in cm³ ÷ 1000', { size: 18, weight: 700 }));
  o.push(t(70, 484, 'for example, 250 cm³ = 0.250 dm³', { size: 17 }));
  return finish(o, 500, 'Mass, moles and concentration (Higher tier only)', ['Convert the volume to dm³ first. Doubling the mass in the same volume doubles the concentration; doubling the volume halves it.']);
}
export const figures = [{
  name: '01-mass-moles-concentration', after: '## Converting between g/dm³ and mol/dm³', svg: fig(),
  alt: 'Higher tier only. Three boxes in a row: mass in grams, moles, and concentration in mol/dm³. Arrows above run left to right: divide by Mᵣ to go from mass to moles, and divide by V, the volume in dm³, to go from moles to concentration. Arrows below run right to left: multiply by V and multiply by Mᵣ. A fourth box, concentration in g/dm³, sits below concentration in mol/dm³: multiply by Mᵣ to go down to g/dm³ and divide by Mᵣ to go back. A note says V, the volume in dm³, equals volume in cm³ divided by 1000, so 250 cm³ is 0.250 dm³.',
  caption: 'Mass, moles and concentration (Higher tier only): divide by Mᵣ, then by the volume in dm³.' }];
