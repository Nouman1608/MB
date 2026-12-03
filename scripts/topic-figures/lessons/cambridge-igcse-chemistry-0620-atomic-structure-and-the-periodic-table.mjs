// Reading the symbol of an ion and its electron shells (0620 2.2).
import { C, t, rect, panel, circ, eDot, shells, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-atomic-structure-and-the-periodic-table';
function fig() {
  const o = [];
  o.push(panel(40, 100, 420, 440)); o.push(panel(480, 100, 380, 440));
  o.push(t(250, 136, 'Reading a symbol', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  // symbol
  o.push(t(140, 215, '27', { size: 46, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(140, 275, '13', { size: 46, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(240, 275, 'Al', { size: 88, weight: 700, anchor: 'middle' }));
  o.push(t(345, 215, '3+', { size: 46, weight: 700, anchor: 'middle', fill: C.olive }));
  const rows = [
    ['27', C.blue, 'mass number: protons + neutrons'],
    ['13', C.rust, 'proton number: protons'],
    ['3+', C.olive, 'charge: 3 electrons lost'],
  ];
  rows.forEach(([n, col, d], i) => {
    o.push(t(70, 345 + i * 36, n, { size: 21, weight: 700, fill: col }));
    o.push(t(125, 345 + i * 36, d, { size: 18 }));
  });
  o.push(rect(70, 432, 360, 100, C.tealLight, C.tealDark, 2.5, 10));
  o.push(t(250, 464, 'Protons 13', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(250, 490, 'Neutrons 27 − 13 = 14', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(250, 516, 'Electrons 13 − 3 = 10', { size: 18, weight: 700, anchor: 'middle' }));
  // shells
  o.push(t(670, 136, 'Al³⁺ has the configuration 2,8', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const cx = 670, cy = 320;
  shells(o, cx, cy, [2, 8], { r0: 62, step: 44, nr: 40 });
  o.push(t(cx, cy - 6, '13 p', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(cx, cy + 16, '14 n', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(670, 458, '10 electrons: 2 in the first shell,', { size: 17, anchor: 'middle' }));
  o.push(t(670, 482, '8 in the second shell', { size: 17, anchor: 'middle' }));
  o.push(t(670, 514, 'The atom (13 electrons) is 2,8,3.', { size: 16, anchor: 'middle', fill: C.muted }));
  return done(o, 570, 'Particles in an aluminium ion');
}
export const figures = [{
  name: '01-aluminium-ion-symbol-and-shells', after: '## Proton number and mass number', svg: fig(),
  alt: 'The symbol of the aluminium ion with mass number 27, proton number 13 and charge 3+. It has 13 protons, 14 neutrons (27 minus 13) and 10 electrons (13 minus 3). A shell diagram shows a nucleus of 13 protons and 14 neutrons with 2 electrons in the first shell and 8 in the second, configuration 2,8.',
  caption: 'Reading the symbol of Al³⁺: 13 protons, 14 neutrons and 10 electrons arranged 2,8.' }];
