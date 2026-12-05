// Figure for AQA A-level Chemistry 7405, Chlorination of alkanes: free-radical chain, methane and chlorine.
import { C, t, tc, rect, arrow, finish, node, path } from './_aqa-chem-c01-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-chlorination-of-alkanes';
function fig() {
  const o = [];
  o.push(tc(450, 150, 'CH₄ + Cl₂ → CH₃Cl + HCl   (UV light)', { size: 22, weight: 700 }));
  node(o, 70, 180, 760, 70, ['Initiation', 'Cl₂ → 2Cl•   (UV light, homolytic fission: two radicals made)'], { size: 18 });
  o.push(rect(50, 270, 800, 210, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 304, 'Propagation: one radical in, one radical out', { size: 18, weight: 700, fill: C.tealDark }));
  node(o, 70, 325, 330, 70, ['Propagation 1', 'Cl• + CH₄ → •CH₃ + HCl'], { size: 18, fill: '#f4e3cf', edge: C.rust });
  node(o, 500, 325, 330, 70, ['Propagation 2', '•CH₃ + Cl₂ → CH₃Cl + Cl•'], { size: 18, fill: '#f4e3cf', edge: C.rust });
  o.push(arrow(402, 360, 498, 360, { w: 4, marker: 'ahR', color: C.rust }));
  o.push(path('M665,397 L665,432 L235,432 L235,415', { stroke: C.rust, w: 4 }));
  o.push(arrow(235, 420, 235, 399, { w: 4, marker: 'ahR', color: C.rust }));
  o.push(tc(450, 462, 'Cl• is regenerated, so one initiation leads to many cycles', { size: 16, weight: 700, fill: C.rust }));
  node(o, 70, 500, 760, 100, ['Termination: no radicals left', 'Cl• + Cl• → Cl₂       •CH₃ + Cl• → CH₃Cl       •CH₃ + •CH₃ → C₂H₆'], { size: 18, fill: '#e8effb', edge: C.blue });
  return finish(o, 600, 'Chlorination of methane: free-radical substitution', ['The C–H and C–C bonds are strong and non-polar, so UV light is needed to break the Cl–Cl bond. A radical has an unpaired electron, shown as a dot. Curly arrows are not needed.']);
}
export const figures = [{ name: '01-radical-chain', after: '## The mechanism', svg: fig(),
  alt: 'Free-radical substitution of methane by chlorine. Initiation: Cl2 to 2Cl radicals with UV light. Propagation 1: Cl radical plus CH4 gives a methyl radical plus HCl. Propagation 2: methyl radical plus Cl2 gives CH3Cl plus a Cl radical, which returns to propagation 1. Termination: Cl radical pairs give Cl2, methyl plus Cl gives CH3Cl, two methyl radicals give C2H6.',
  caption: 'Chlorination of methane: initiation, two propagation steps (Cl• regenerated) and termination.' }];
