// Figure for AQA A-level Chemistry 7405, Mass number and isotopes: reading a nuclide symbol and counting particles (species from the notes).
import { C, t, tc, rect, arrow, line, tbl, finish } from './_aqa-chem-c03-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-mass-number-and-isotopes';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 230, '#ffffff', C.panelEdge, 2.5, 14));
  // nuclide symbol for 32S2-
  o.push(t(150, 235, '32', { size: 40, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(150, 290, '16', { size: 40, weight: 700, fill: C.blue, anchor: 'middle' }));
  o.push(t(240, 270, 'S', { size: 96, weight: 700, anchor: 'middle' }));
  o.push(t(305, 222, '2−', { size: 40, weight: 700, fill: C.olive }));
  o.push(t(70, 144, 'Reading the symbol: ^32^S^2−^', { size: 19, weight: 700, fill: C.tealDark }));
  const lab = (y, s, col) => { o.push(t(400, y, s, { size: 18, weight: 700, fill: col })); };
  lab(200, 'Mass number A (top left) = protons + neutrons = 32', C.rust);
  lab(245, 'Atomic number Z (bottom left) = protons = 16', C.blue);
  lab(290, 'Charge (top right) = 2−', C.olive);
  o.push(t(70, 328, 'protons = Z      neutrons = A − Z      electrons = Z − charge', { size: 17, weight: 700 }));
  const y = tbl(o, ['Species', 'Protons', 'Neutrons', 'Electrons'], [260, 180, 180, 180], [
    ['³²S^2−^', '16', '16', '18'], ['⁶⁵Zn^2+^', '30', '35', '28'], ['¹²⁷I^−^', '53', '74', '54'], ['³H', '1', '2', '1']], { x0: 50, y0: 365, size: 18 });
  return finish(o, y, 'Counting protons, neutrons and electrons', ['Isotopes of an element have the same number of protons but different numbers of neutrons, so they have the same chemical properties and different masses.']);
}
export const figures = [{ name: '01-counting-particles', after: '## Counting particles: A, Z and charge', svg: fig(),
  alt: 'The symbol for a sulfide ion, 32 S 2-, with mass number 32 at top left, atomic number 16 at bottom left and charge 2- at top right. Rules: protons equal Z, neutrons equal A minus Z, electrons equal Z minus charge. Table: 32S2- has 16 protons, 16 neutrons, 18 electrons; 65Zn2+ has 30, 35, 28; 127I- has 53, 74, 54; 3H has 1, 2, 1.',
  caption: 'Reading a nuclide symbol: protons = Z, neutrons = A − Z, electrons = Z − charge.' }];
