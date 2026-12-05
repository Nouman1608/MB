// Figure for AQA A-level Chemistry 7405, Applications of Hess's law: formation cycle for ethanol combustion.
import { C, t, tc, arrow, finish, pnl, node } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-applications-of-hesss-law';
function fig() {
  const o = []; pnl(o, 110, 400, 'Enthalpy cycle from enthalpies of formation');
  node(o, 70, 170, 270, 80, ['C₂H₅OH(l) + 3O₂(g)', 'reactants'], { size: 18 });
  node(o, 560, 170, 270, 80, ['2CO₂(g) + 3H₂O(l)', 'products'], { size: 18 });
  node(o, 290, 400, 320, 80, ['2C(s) + 3H₂(g) + 3½O₂(g)', 'elements'], { size: 18, fill: C.cream, edge: C.olive });
  o.push(arrow(340, 210, 556, 210, { w: 4 })); o.push(tc(448, 196, 'ΔrH', { size: 20, weight: 700, fill: C.rust }));
  o.push(arrow(330, 396, 220, 256, { w: 4, color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(570, 396, 680, 256, { w: 4, color: C.tealDark, marker: 'ahT' }));
  o.push(t(70, 330, 'ΔfH(C₂H₅OH)', { size: 17, weight: 700, fill: C.tealDark })); o.push(t(70, 354, '= −277', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(830, 330, '2(−394) + 3(−286)', { size: 17, weight: 700, fill: C.tealDark, anchor: 'end' })); o.push(t(830, 354, '= −1646', { size: 17, weight: 700, fill: C.tealDark, anchor: 'end' }));
  o.push(tc(450, 310, 'ΔrH = −1646 − (−277)', { size: 19, weight: 700 }));
  o.push(tc(450, 340, '= −1369 kJ mol^−1^', { size: 19, weight: 700, fill: C.rust }));
  return finish(o, 510, 'Hess’s law: route 1 = route 2', ['ΔrH = ΣΔfH(products) − ΣΔfH(reactants). Data: ΔfH of C₂H₅OH −277, CO₂ −394, H₂O(l) −286 kJ mol^−1^. Elements in their standard state have ΔfH of zero.']);
}
export const figures = [{ name: '01-formation-cycle', after: '### A formation cycle', svg: fig(),
  alt: 'Enthalpy cycle for C2H5OH(l) + 3O2(g) forming 2CO2(g) + 3H2O(l). The elements 2C, 3H2 and 3.5 O2 sit below. The route from the elements to the reactants has enthalpy change minus 277, and to the products 2 times minus 394 plus 3 times minus 286, which is minus 1646. So the enthalpy change of reaction is minus 1646 minus minus 277, which is minus 1369 kilojoules per mole.',
  caption: 'Formation cycle for burning ethanol: ΔrH = −1646 − (−277) = −1369 kJ mol⁻¹.' }];
