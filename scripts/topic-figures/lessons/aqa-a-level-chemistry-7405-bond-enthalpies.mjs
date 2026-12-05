// Figure for AQA A-level Chemistry 7405, Bond enthalpies: methane combustion (to steam) from mean bond enthalpies.
import { C, t, tc, arrow, finish, pnl, line, dash, vdbl } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-bond-enthalpies';
function fig() {
  const o = []; pnl(o, 110, 430, 'CH₄ + 2O₂ → CO₂ + 2H₂O(g) from mean bond enthalpies');
  const s = 0.07, yR = 390, yA = yR - 2648 * s, yP = yR + 818 * s;
  o.push(line(80, yR, 240, yR, C.ink, 5)); o.push(tc(160, yR + 28, 'CH₄ + 2O₂', { size: 17, weight: 700 }));
  o.push(line(380, yA, 540, yA, C.rust, 5)); o.push(tc(460, yA - 12, 'gaseous atoms', { size: 17, weight: 700, fill: C.rust }));
  o.push(line(660, yP, 820, yP, C.tealDark, 5)); o.push(tc(740, yP + 28, 'CO₂ + 2H₂O(g)', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(arrow(230, yR - 8, 396, yA + 10, { w: 3.5 }));
  o.push(arrow(530, yA + 10, 690, yP - 10, { w: 3.5, color: C.tealDark, marker: 'ahT' }));
  o.push(t(70, 240, 'Bonds broken (absorbs energy)', { size: 16, weight: 700 }));
  o.push(t(70, 264, '4(413) + 2(498) = 2648', { size: 16 }));
  o.push(t(590, 236, 'Bonds formed (releases energy)', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(t(590, 260, '2(805) + 4(464) = 3466', { size: 16 }));
  o.push(dash(250, yR, 720, yR, C.muted, 2));
  o.push(vdbl(700, yR + 4, yP - 4, C.rust, 3));
  o.push(t(712, yR + 36, 'ΔH', { size: 17, weight: 700, fill: C.rust }));
  o.push(tc(450, 520, 'ΔH = 2648 − 3466 = −818 kJ mol^−1^', { size: 19, weight: 700, fill: C.rust }));
  return finish(o, 550, 'ΔH = Σ(bonds broken) − Σ(bonds formed)', ['Mean bond enthalpies in kJ mol^−1^: C–H 413, O=O 498, C=O 805, O–H 464. The water is steam, so this is an approximate gas-phase value.']);
}
export const figures = [{ name: '01-methane-combustion-bond-enthalpies', after: '### Worked example 1: combustion of methane', svg: fig(),
  alt: 'Energy diagram for CH4 + 2O2 giving CO2 + 2H2O(g). Breaking 4 C-H and 2 O=O bonds absorbs 4 times 413 plus 2 times 498, which is 2648 kilojoules per mole, taking the reactants up to gaseous atoms. Forming 2 C=O and 4 O-H bonds releases 2 times 805 plus 4 times 464, which is 3466, taking the atoms down to the products. ΔH is 2648 minus 3466, which is minus 818 kilojoules per mole.',
  caption: 'Methane burning to steam: bonds broken 2648, bonds formed 3466, ΔH = −818 kJ mol⁻¹.' }];
