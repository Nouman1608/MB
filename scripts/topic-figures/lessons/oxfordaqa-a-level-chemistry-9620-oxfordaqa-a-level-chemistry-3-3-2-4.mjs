// Figure for OxfordAQA A-level Chemistry 9620, 3.3.2.4 Chlorination of alkanes: radical chain mechanism for methane.
import { C, t, tc, rect, arrow, finish, node, path } from './_oxa-chem-g3-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-2-4';
function fig() {
  const o = [];
  o.push(tc(450, 150, 'CH₄ + Cl₂ → CH₃Cl + HCl   (UV light)', { size: 22, weight: 700 }));
  node(o, 70, 180, 760, 70, ['Initiation', 'Cl₂ → 2Cl•   (UV light, homolytic fission: 0 radicals in, 2 out)'], { size: 18 });
  o.push(rect(50, 270, 800, 210, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 304, 'Propagation: one radical in, one radical out', { size: 18, weight: 700, fill: C.tealDark }));
  node(o, 70, 325, 330, 70, ['Propagation 1', 'CH₄ + Cl• → •CH₃ + HCl'], { size: 18, fill: '#f4e3cf', edge: C.rust });
  node(o, 500, 325, 330, 70, ['Propagation 2', '•CH₃ + Cl₂ → CH₃Cl + Cl•'], { size: 18, fill: '#f4e3cf', edge: C.rust });
  o.push(arrow(402, 360, 498, 360, { w: 4, marker: 'ahR', color: C.rust }));
  o.push(path('M665,397 L665,432 L235,432 L235,415', { stroke: C.rust, w: 4 }));
  o.push(arrow(235, 420, 235, 399, { w: 4, marker: 'ahR', color: C.rust }));
  o.push(tc(450, 462, 'Cl• is regenerated, so the cycle repeats', { size: 16, weight: 700, fill: C.rust }));
  node(o, 70, 500, 760, 100, ['Termination: two radicals in, none out', 'Cl• + Cl• → Cl₂       •CH₃ + Cl• → CH₃Cl       •CH₃ + •CH₃ → C₂H₆'], { size: 18, fill: '#e8effb', edge: C.blue });
  return finish(o, 600, 'Chlorination of methane: free-radical substitution', ['Cl–Cl (about 243 kJ mol⁻¹) is weaker than C–H (about 413 kJ mol⁻¹), so UV light breaks the Cl–Cl bond. A radical has an unpaired electron, shown as a dot; no curly arrows are used.']);
}
export const figures = [{ name: '01-radical-chain', after: '## The mechanism, step by step', svg: fig(),
  alt: 'Free-radical substitution of methane by chlorine. Initiation: Cl2 to 2Cl radicals with UV light. Propagation 1: CH4 plus Cl radical gives a methyl radical plus HCl. Propagation 2: methyl radical plus Cl2 gives CH3Cl plus a Cl radical, which returns to propagation 1. Termination: Cl radical pairs give Cl2, methyl plus Cl gives CH3Cl, two methyl radicals give C2H6.',
  caption: 'Chlorination of methane: initiation, two propagation steps (Cl• regenerated) and termination.' }];
