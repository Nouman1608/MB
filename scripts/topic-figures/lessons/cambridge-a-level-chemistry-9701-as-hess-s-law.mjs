// Figure for Cambridge A Level Chemistry 9701 (AS), Hess's law: formation of ethanol from combustion data (notes worked example).
import { C, t, tc, bx, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-hess-s-law';
function fig() {
  const o = [];
  bx(o, 50, 115, 300, 80, ['2C + 3H₂ + ½O₂', 'elements'], { size: 18, fill: '#fbf1d2', edge: C.olive });
  bx(o, 550, 115, 300, 80, ['C₂H₅OH', 'ethanol'], { size: 18, fill: '#fbf1d2', edge: C.olive });
  bx(o, 280, 345, 340, 80, ['2CO₂ + 3H₂O', 'combustion products'], { size: 18, fill: C.tealLight, edge: C.tealDark });
  o.push(arrow(354, 155, 546, 155, { w: 4 }));
  o.push(tc(450, 140, 'ΔHf = ?', { size: 19, weight: 700, fill: C.rust }));
  o.push(arrow(200, 200, 330, 340, { w: 4 }));
  o.push(t(40, 285, '2(−394) + 3(−286)', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(40, 305, '= −1646 kJ mol⁻¹', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(arrow(700, 200, 570, 340, { w: 4 }));
  o.push(t(690, 285, 'ΔHc = −1367', { size: 16, weight: 700, fill: C.tealDark }));
  return finish(o, 450, 'Hess cycle: ΔHf of ethanol from ΔHc data', ['ΔHf = Σ ΔHc(reactants) − Σ ΔHc(products) = [2(−394) + 3(−286)] − (−1367) = −788 − 858 + 1367 = −279 kJ mol⁻¹. ΔHc values: C −394, H₂ −286, C₂H₅OH −1367 kJ mol⁻¹.']);
}
export const figures = [{ name: '01-ethanol-cycle', after: '## Combustion data', svg: fig(),
  alt: 'Hess cycle. Elements 2C + 3H2 + 1/2 O2 form ethanol with enthalpy change of formation unknown. Both burn to 2CO2 + 3H2O: the elements with 2(-394) + 3(-286) = -1646 kJ per mole, ethanol with -1367. The enthalpy of formation is -1646 + 1367 = -279 kJ per mole.',
  caption: 'Finding ΔHf of ethanol from combustion data: −1646 − (−1367) = −279 kJ mol⁻¹.' }];
