// Figure for AQA A-level Chemistry 7405, Benzene bonding: enthalpy of hydrogenation evidence for delocalisation.
import { C, t, tc, arrow, finish, pnl, line, dash } from './_aqa-chem-c02-helpers.mjs';
import { vdbl } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-benzene-bonding';
function fig() {
  const o = []; pnl(o, 110, 430, 'Enthalpy of hydrogenation: benzene is more stable');
  // energy scale: 0 at y=200 (triene), -152 at y=200+152*s, -360 at y=200+360*s, s=0.8
  const s = 0.8, yT = 200, yB = yT + 152 * s, yC = yT + 360 * s;
  o.push(arrow(110, yC + 20, 110, 175, { w: 3 }));
  o.push(`<text x="82" y="${(yC + 150) / 2}" font-size="17" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 82 ${(yC + 150) / 2})">enthalpy</text>`);
  o.push(line(180, yT, 420, yT, C.ink, 5)); o.push(tc(300, yT - 12, 'cyclohexa-1,3,5-triene (predicted)', { size: 16, weight: 700 }));
  o.push(line(480, yB, 720, yB, C.tealDark, 5)); o.push(tc(600, yB - 12, 'benzene', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(line(200, yC, 730, yC, C.ink, 5)); o.push(tc(450, yC + 28, 'cyclohexane (all routes end here)', { size: 16, weight: 700 }));
  // hydrogenation arrows
  o.push(arrow(240, yT + 6, 240, yC - 6, { w: 3.5 })); o.push(t(250, (yT + yC) / 2 - 10, '3 × (−120) = −360', { size: 16, weight: 700 }));
  o.push(arrow(660, yB + 6, 660, yC - 6, { w: 3.5, color: C.tealDark, marker: 'ahT' })); o.push(t(670, (yB + yC) / 2 + 6, '−208', { size: 16, weight: 700, fill: C.tealDark }));
  // gap
  o.push(dash(420, yT, 540, yT, C.ink, 2)); o.push(dash(420, yB, 480, yB, C.ink, 2));
  o.push(vdbl(520, yT + 4, yB - 4, C.rust, 3));
  o.push(t(534, (yT + yB) / 2 + 6, '152 kJ mol^−1^', { size: 17, weight: 700, fill: C.rust }));
  
  return finish(o, 540, 'Evidence for delocalisation', ['Predicted for three localised C=C bonds: 3 × (−120) = −360 kJ mol^−1^. Measured for benzene: −208 kJ mol^−1^, which is −208 − (−360) = +152 kJ mol^−1^ less exothermic.']);
}
export const figures = [{ name: '01-hydrogenation-evidence', after: '### 2. Enthalpy of hydrogenation', svg: fig(),
  alt: 'Energy level diagram. The predicted cyclohexa-1,3,5-triene sits highest; benzene sits 152 kilojoules per mole lower; cyclohexane is lowest. Hydrogenating the predicted triene releases 3 times minus 120, which is minus 360; hydrogenating benzene releases only minus 208, so benzene is 152 kilojoules per mole more stable because of delocalisation.',
  caption: 'Benzene (−208 kJ mol⁻¹) is 152 kJ mol⁻¹ more stable than the predicted triene (3 × −120 = −360).' }];
