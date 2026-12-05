// Figure for AQA A-level Chemistry 7405, Fractional distillation of crude oil: fractions and uses up the column.
import { C, t, tc, rect, line, arrow, finish } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-fractional-distillation-of-crude-oil';
function fig() {
  const o = [];
  const rows = [['Refinery gases', '1 to 4', 'Heating and cooking'], ['Petrol', '5 to 10', 'Car fuel'], ['Naphtha', '7 to 14', 'Chemical feedstock'], ['Kerosene', '10 to 16', 'Jet fuel'], ['Diesel', '14 to 20', 'Diesel engines'], ['Fuel oil', '20 to 70', 'Ships, power stations'], ['Bitumen', 'Over 70', 'Roads']];
  const y0 = 150, rh = 56, x = 160, w = 140;
  o.push(t(340, 128, 'Fraction', { size: 16, weight: 700, fill: C.muted })); o.push(t(530, 128, 'Carbons', { size: 16, weight: 700, fill: C.muted })); o.push(t(650, 128, 'Use', { size: 16, weight: 700, fill: C.muted }));
  o.push(rect(x, y0, w, rh * rows.length, C.tealLight, C.ink, 4, 8));
  rows.forEach(([n, c, u], i) => {
    const yc = y0 + i * rh + rh / 2;
    if (i) o.push(line(x, y0 + i * rh, x + w, y0 + i * rh, C.ink, 2.5));
    o.push(line(x + w, yc, 330, yc, C.muted, 2));
    o.push(t(340, yc + 6, n, { size: 19, weight: 700, fill: C.tealDark })); o.push(t(530, yc + 6, c, { size: 18 })); o.push(t(650, yc + 6, u, { size: 18 }));
  });
  // temperature arrow
  o.push(arrow(95, y0 + rh * 7 - 10, 95, y0 + 10, { w: 4, color: C.blue, marker: 'ah' }));
  o.push(tc(95, y0 - 12, 'cooler', { size: 17, weight: 700, fill: C.blue }));
  o.push(tc(95, y0 + rh * 7 + 24, 'hotter', { size: 17, weight: 700, fill: C.rust }));
  o.push(tc(95, y0 + rh * 7 + 44, '', { size: 12 }));
  // inlet
  o.push(arrow(x + w / 2, y0 + rh * 7 + 62, x + w / 2, y0 + rh * 7 + 4, { w: 4, color: C.rust, marker: 'ahR' }));
  o.push(t(x + w / 2 + 24, y0 + rh * 7 + 52, 'heated crude oil, mostly vapour, enters the bottom', { size: 16 }));
  return finish(o, y0 + rh * 7 + 80, 'Fractional distillation of crude oil', ['Each vapour condenses where the column is cooler than its boiling point. Shorter molecules leave at the top (lower boiling point, more volatile, less viscous); the longest stay at the bottom. No covalent bonds break.']);
}
export const figures = [{
  name: '01-fractionating-column', after: '### The fractions', svg: fig(),
  alt: 'A fractionating column, cooler at the top and hotter at the bottom, with heated crude oil entering at the bottom. From top to bottom the fractions are refinery gases (1 to 4 carbons, heating and cooking), petrol (5 to 10, car fuel), naphtha (7 to 14, chemical feedstock), kerosene (10 to 16, jet fuel), diesel (14 to 20, diesel engines), fuel oil (20 to 70, ships and power stations) and bitumen (over 70, roads).',
  caption: 'A fractionating column: shorter molecules leave higher up, longer molecules lower down.' }];
