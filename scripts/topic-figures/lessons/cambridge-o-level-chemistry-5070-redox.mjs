// Figure for Cambridge O Level Chemistry 5070, Redox: magnesium with an acid split into half-equations.
import { C, t, tc, rect, arrow, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-redox';
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 90, C.cream, C.olive, 3, 14));
  o.push(tc(450, 138, 'Mg + 2H⁺ → Mg²⁺ + H₂', { size: 28, weight: 700 }));
  o.push(tc(450, 170, 'magnesium with an acid', { size: 16, fill: C.muted }));
  o.push(rect(50, 214, 340, 220, '#f3d9c8', C.rust, 3, 14)); o.push(rect(510, 214, 340, 220, '#dfe9f6', C.blue, 3, 14));
  o.push(t(70, 248, 'Oxidation', { size: 21, weight: 700, fill: C.rust })); o.push(t(530, 248, 'Reduction', { size: 21, weight: 700, fill: C.blue }));
  o.push(tc(220, 300, 'Mg → Mg²⁺ + 2e⁻', { size: 24, weight: 700 })); o.push(tc(680, 300, '2H⁺ + 2e⁻ → H₂', { size: 24, weight: 700 }));
  lines(o, 70, 340, ['Loses electrons', 'Mg is the reducing agent (it is itself oxidised)'], 300, { size: 16 });
  lines(o, 530, 340, ['Gains electrons', 'H⁺ is the oxidising agent (it is itself reduced)'], 300, { size: 16 });
  o.push(arrow(396, 300, 504, 300, { w: 4 })); o.push(tc(450, 278, '2e⁻', { size: 20, weight: 700 }));
  o.push(rect(50, 454, 800, 108, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 484, 'OIL RIG: Oxidation Is Loss, Reduction Is Gain (of electrons)', { size: 17, weight: 700, fill: C.tealDark }));
  lines(o, 70, 512, ['Oxidation: gain of oxygen; loss of electrons; increase in oxidation number.', 'Reduction: loss of oxygen; gain of electrons; decrease in oxidation number.'], 760, { size: 15.5, lh: 1.4 });
  return finish(o, 562, 'Redox: two half-equations', ['The electrons lost equal the electrons gained (2 each here). A metal reacting with an acid is redox, even though neutralisation is not.']);
}
export const figures = [{
  name: '01-half-equations-mg-acid', after: '## Three ways to define oxidation and reduction', notesAfter: '## Splitting an ionic equation into half-equations',
  check: ['Mg', 'H+', 'electrons'], svg: fig(),
  alt: 'The reaction of magnesium with an acid, Mg + 2H⁺ → Mg²⁺ + H₂, split into two half-equations. Oxidation: Mg → Mg²⁺ + 2e⁻; magnesium loses electrons and is the reducing agent. Reduction: 2H⁺ + 2e⁻ → H₂; hydrogen ions gain electrons and are the oxidising agent. An arrow shows 2 electrons passing from magnesium to the hydrogen ions. OIL RIG: Oxidation Is Loss, Reduction Is Gain of electrons. Oxidation is gain of oxygen, loss of electrons or an increase in oxidation number; reduction is loss of oxygen, gain of electrons or a decrease in oxidation number.',
  caption: 'Mg + 2H⁺ → Mg²⁺ + H₂ as an oxidation half-equation and a reduction half-equation.' }];
