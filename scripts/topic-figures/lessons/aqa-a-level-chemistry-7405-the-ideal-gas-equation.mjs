// Figure for AQA A-level Chemistry 7405, The ideal gas equation: worked pressure example in SI units.
import { C, t, tc, rect, arrow, finish, circ } from './_aqa-chem-c04-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-the-ideal-gas-equation';
function fig() {
  const o = [];
  const rows = [
    ['Amount of gas', 'n = 2.20 g ÷ 44.0 = 0.0500 mol'],
    ['Temperature to kelvin', 'T = 50 + 273 = 323 K'],
    ['Volume to m³ (dm³ × 10⁻³)', 'V = 1.50 × 10⁻³ m³'],
    ['Substitute into p = nRT ÷ V', 'p = (0.0500 × 8.31 × 323) ÷ (1.50 × 10⁻³) = 8.95 × 10⁴ Pa = 89.5 kPa'],
  ];
  o.push(tc(450, 120, '2.20 g of CO₂ (Mᵣ 44.0) in 1.50 dm³ at 50 °C: find the pressure', { size: 20, weight: 700, fill: C.tealDark }));
  const rh = 82, gap = 26;
  rows.forEach((r, i) => {
    const y = 150 + i * (rh + gap), last = i === rows.length - 1;
    o.push(rect(50, y, 800, rh, last ? C.cream : C.tealLight, last ? C.olive : C.tealDark, 3, 14));
    o.push(circ(88, y + rh / 2, 20, C.mustard, C.ink, 2.5)); o.push(tc(88, y + rh / 2 + 7, String(i + 1), { size: 20, weight: 700 }));
    o.push(t(124, y + 33, r[0], { size: 17, weight: 700, fill: last ? C.olive : C.tealDark }));
    o.push(t(124, y + 62, r[1], { size: 21, weight: last ? 700 : 400 }));
    if (!last) o.push(arrow(88, y + rh + 3, 88, y + rh + gap - 3, { w: 3.5 }));
  });
  return finish(o, 150 + 4 * rh + 3 * gap, 'Ideal gas equation: pV = nRT in SI units', ['Convert every quantity to SI first: kPa × 10³ = Pa, dm³ × 10⁻³ = m³, cm³ × 10⁻⁶ = m³, °C + 273 = K. R = 8.31 J K⁻¹ mol⁻¹ is given.']);
}
export const figures = [{
  name: '01-worked-pressure', after: '## Worked example 1: pressure in a container', svg: fig(),
  alt: 'Four numbered steps for the pressure of 2.20 g of CO2 (Mr 44.0) in 1.50 dm3 at 50 degrees C. n = 2.20 divided by 44.0 = 0.0500 mol; T = 50 + 273 = 323 K; V = 1.50 x 10^-3 m3; p = nRT over V = 0.0500 x 8.31 x 323 divided by 1.50 x 10^-3 = 8.95 x 10^4 Pa = 89.5 kPa.',
  caption: 'Pressure of 0.0500 mol of CO₂ in 1.50 × 10⁻³ m³ at 323 K: 8.95 × 10⁴ Pa = 89.5 kPa.' }];
