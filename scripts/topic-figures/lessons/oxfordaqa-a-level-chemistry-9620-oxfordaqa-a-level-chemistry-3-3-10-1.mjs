// Figure for OxfordAQA A-level Chemistry 9620 3.3.10.1: hydrogenation enthalpy levels showing the stability of benzene.
import { C, t, tc, arrow, finish, pnl, line, dash, vdbl } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-10-1';
function fig() {
  const o = []; pnl(o, 110, 475, 'Hydrogenation enthalpy levels (to scale)', 50, 800);
  const s = 0.8, yb = 500, yB = yb - 208 * s, yT = yb - 360 * s;
  o.push(line(100, yb, 840, yb, C.tealDark, 6)); o.push(t(110, yb + 28, 'cyclohexane (lowest level)', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(line(120, yT, 340, yT, C.olive, 6)); o.push(tc(230, yT - 30, 'cyclohexa-1,3,5-triene + 3H₂', { size: 15, weight: 700, fill: C.olive })); o.push(tc(230, yT - 12, '(predicted, not real)', { size: 13.5, fill: C.olive }));
  o.push(line(430, yB, 640, yB, C.rust, 6)); o.push(tc(535, yB - 14, 'benzene + 3H₂', { size: 16, weight: 700, fill: C.rust }));
  o.push(arrow(230, yT + 8, 230, yb - 10, { w: 4, color: C.olive, marker: 'ahO' })); o.push(t(246, (yT + yb) / 2 + 2, '3 × (−120)', { size: 15, weight: 700, fill: C.olive })); o.push(t(246, (yT + yb) / 2 + 22, '= −360', { size: 15, weight: 700, fill: C.olive }));
  o.push(arrow(535, yB + 8, 535, yb - 10, { w: 4, color: C.rust, marker: 'ahR' })); o.push(t(551, (yB + yb) / 2 + 2, '−208', { size: 17, weight: 700, fill: C.rust })); o.push(t(551, (yB + yb) / 2 + 22, 'measured', { size: 13.5, fill: C.muted }));
  o.push(dash(340, yT, 706, yT, C.muted, 2)); o.push(dash(640, yB, 706, yB, C.muted, 2));
  o.push(vdbl(700, yT + 4, yB - 4, C.ink, 3));
  const m = (yT + yB) / 2;
  o.push(t(716, m - 20, 'extra', { size: 15, weight: 700 })); o.push(t(716, m - 2, 'stability', { size: 15, weight: 700 }));
  o.push(t(716, m + 20, '360 − 208', { size: 13.5, fill: C.muted })); o.push(t(716, m + 38, '≈ 150', { size: 13.5, fill: C.muted }));
  o.push(tc(450, 562, 'ΔH values in kJ mol^−1^; cyclohexene (one C=C) is about −120.', { size: 14, fill: C.muted }));
  return finish(o, 590, 'Why benzene is more stable than the triene', ['Benzene releases less energy on hydrogenation (about −208) than three isolated C=C bonds would (3 × −120 = −360), so it is about 150 kJ mol^−1^ more stable. The p electrons are delocalised over all six carbons.']);
}
export const figures = [{ name: '01-benzene-stability', after: '## Thermochemical evidence', svg: fig(),
  alt: 'Enthalpy level diagram. Cyclohexane is the lowest level. Benzene plus 3H2 lies above it by 208 kilojoules per mole, the measured enthalpy of hydrogenation. Cyclohexa-1,3,5-triene plus 3H2 lies higher, by 3 times 120 which is 360 kilojoules per mole, the predicted value. The gap between the two upper levels, 360 minus 208, about 150 kilojoules per mole, is the extra stability of benzene from delocalisation.',
  caption: 'Benzene is about 150 kJ mol⁻¹ more stable than the predicted cyclohexa-1,3,5-triene, because its p electrons are delocalised.' }];
