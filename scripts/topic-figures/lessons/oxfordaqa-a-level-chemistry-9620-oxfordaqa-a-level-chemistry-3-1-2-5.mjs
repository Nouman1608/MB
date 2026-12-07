// OxfordAQA A-level Chemistry 9620 3.1.2.5 Balanced equations and associated calculations: gas volume ratio (notes example).
import { C, t, tc, rect, finish } from './_oxa-chem-g1-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-2-5';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 70, C.tealLight, C.tealDark, 3, 14));
  o.push(tc(450, 156, 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O', { size: 30, weight: 700, fill: C.tealDark }));
  o.push(rect(50, 200, 800, 300, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 236, 'Gases at the same temperature and pressure: volume ratio = mole ratio', { size: 19, weight: 700, fill: C.tealDark }));
  const bars = [['C₃H₈', 1, '50 cm³', C.rust], ['O₂', 5, '250 cm³', C.blue], ['CO₂', 3, '150 cm³', C.tealDark]];
  bars.forEach(([n, k, v, col], i) => {
    const y = 262 + i * 66;
    o.push(t(70, y + 34, n, { size: 22, weight: 700, fill: col }));
    for (let j = 0; j < k; j++) o.push(rect(170 + j * 96, y, 90, 48, col, C.ink, 2.5, 6));
    o.push(t(170 + k * 96 + 8, y + 33, `${v}  (${k} part${k > 1 ? 's' : ''})`, { size: 17, weight: 700 }));
  });
  o.push(t(70, 466, 'Each block is 50 cm³. Water is not drawn as a gas volume.', { size: 15, fill: C.muted }));
  return finish(o, 500, 'Reading volumes from a balanced equation', ['50 cm³ of propane needs 5 × 50 = 250 cm³ of O₂ and gives 3 × 50 = 150 cm³ of CO₂. This shortcut works only for gases.']);
}
export const figures = [{ name: '01-gas-volume-ratio', after: '## Calculations from equations', svg: fig(),
  alt: 'The equation C3H8 + 5O2 gives 3CO2 + 4H2O. Bars of equal blocks, each block 50 cm3, show propane as one block (50 cm3), oxygen as five blocks (250 cm3) and carbon dioxide as three blocks (150 cm3), because for gases at the same temperature and pressure the volume ratio equals the mole ratio.',
  caption: '50 cm³ of propane needs 250 cm³ of oxygen and gives 150 cm³ of carbon dioxide.' }];
