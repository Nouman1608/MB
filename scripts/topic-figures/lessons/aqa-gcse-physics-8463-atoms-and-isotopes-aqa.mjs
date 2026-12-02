// AQA GCSE Physics 8463, Atoms and isotopes (4.4.1). Nuclear notation with symbols only (lesson and notes use different worked examples).
import { svg, panel, t, arrow } from '../style.mjs';
import { C, sb, box } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-atoms-and-isotopes-aqa';

function notation() {
  const o = [];
  // Left: the symbol
  o.push(panel(40, 110, 400, 300));
  o.push(t(240, 145, 'Nuclear notation', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(100, 270, 'A', { size: 52, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(100, 350, 'Z', { size: 52, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(190, 320, 'X', { size: 110, weight: 700, anchor: 'middle' }));
  o.push(t(270, 190, 'Top left: A', { size: 18, weight: 700, fill: C.blue }));
  o.push(t(270, 214, 'mass number =', { size: 16, fill: C.blue }));
  o.push(t(270, 236, 'protons + neutrons', { size: 16, fill: C.blue }));
  o.push(t(270, 290, 'Bottom left: Z', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(270, 314, 'atomic number =', { size: 16, fill: C.rust }));
  o.push(t(270, 336, 'number of protons', { size: 16, fill: C.rust }));
  // Right: counting rules
  o.push(panel(470, 110, 390, 300));
  o.push(t(665, 145, 'Counting particles', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(495, 195, 'Protons = Z', { size: 21, weight: 700, fill: C.rust }));
  o.push(t(495, 245, 'Neutrons = A − Z', { size: 21, weight: 700, fill: C.blue }));
  o.push(t(495, 295, 'Electrons = protons', { size: 21, weight: 700, fill: C.tealDark }));
  o.push(t(495, 322, '(neutral atom, so no overall charge)', { size: 16, fill: C.muted }));
  o.push(t(495, 372, 'Isotopes: same Z, different A', { size: 20, weight: 700 }));
  o.push(t(495, 396, '(different numbers of neutrons)', { size: 16, fill: C.muted }));
  return svg(900, 450, 'Reading nuclear notation', o.join('\n'));
}

export const figures = [
  { name: '01-nuclear-notation', after: '## Atomic number, mass number and nuclear notation', svg: notation(),
    alt: 'Nuclear notation for an element X: the mass number A, the number of protons plus neutrons, is written top left, and the atomic number Z, the number of protons, bottom left. Protons equal Z, neutrons equal A minus Z, and a neutral atom has as many electrons as protons. Isotopes have the same Z but a different A.',
    caption: 'Nuclear notation: mass number A on top, atomic number Z below; neutrons = A − Z.' },
];
