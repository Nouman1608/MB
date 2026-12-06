// OxfordAQA A-level Chemistry 9620 3.1.2.3 The ideal gas equation: pV = nRT with the SI conversion card.
import { C, t, tc, rect, finish } from './_oxa-chem-g1-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-2-3';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 100, C.tealLight, C.tealDark, 3, 14));
  o.push(tc(450, 164, 'pV = nRT', { size: 40, weight: 700, fill: C.tealDark }));
  o.push(tc(450, 194, 'p in Pa, V in m³, n in mol, R = 8.31 J K⁻¹ mol⁻¹, T in K', { size: 16 }));
  const rows = [['p', '101 kPa', '1.01 × 10⁵ Pa', '× 10³'], ['V', '250 cm³', '2.50 × 10⁻⁴ m³', '× 10⁻⁶'], ['V', '3.50 dm³', '3.50 × 10⁻³ m³', '× 10⁻³'], ['T', '27 °C', '300 K', '+ 273']];
  o.push(rect(50, 234, 800, 250, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 270, 'Convert every quantity to SI before substituting', { size: 20, weight: 700, fill: C.tealDark }));
  rows.forEach(([v, g, s, op], i) => {
    const y = 288 + i * 46;
    o.push(rect(70, y, 760, 40, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 1.5, 8));
    o.push(t(90, y + 27, v, { size: 20, weight: 700, fill: C.rust })); o.push(t(160, y + 27, g, { size: 18 }));
    o.push(`<line x1="330" y1="${y + 24}" x2="420" y2="${y + 24}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
    o.push(tc(375, y + 15, op, { size: 13, fill: C.muted }));
    o.push(t(445, y + 27, s, { size: 18, weight: 700 }));
  });
  return finish(o, 484, 'Ideal gas equation: units first', ['Remember 1 m³ = 10³ dm³ = 10⁶ cm³. Convert the final answer to the unit asked for and give three significant figures.']);
}
export const figures = [{ name: '01-si-conversion-card', after: '## The equation and its units', svg: fig(),
  alt: 'The ideal gas equation pV = nRT with SI units: pressure in pascals, volume in cubic metres, amount in moles, R equal to 8.31 joules per kelvin per mole and temperature in kelvin. A conversion card shows 101 kPa becomes 1.01 times 10 to the 5 Pa, 250 cm3 becomes 2.50 times 10 to the minus 4 m3, 3.50 dm3 becomes 3.50 times 10 to the minus 3 m3, and 27 degrees Celsius becomes 300 K.',
  caption: 'Convert to SI before using pV = nRT: 101 kPa, 250 cm³, 3.50 dm³ and 27 °C.' }];
