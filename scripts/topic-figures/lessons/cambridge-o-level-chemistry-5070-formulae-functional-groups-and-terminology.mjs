// Figure for Cambridge O Level Chemistry 5070, Formulae, functional groups and terminology: four formula types for propan-1-ol.
import { C, t, tc, rect, line, atom, kv, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-formulae-functional-groups-and-terminology';
function fig() {
  const o = [];
  o.push(rect(50, 100, 440, 340, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 134, 'Displayed formula of propan-1-ol', { size: 18, weight: 700, fill: C.tealDark }));
  const cy = 280, xs = [140, 198, 256], xo = 314, xh = 372, d = 50;
  // bonds first
  o.push(line(82, cy, xs[0], cy, C.ink, 3)); o.push(line(xs[0], cy, xs[1], cy, C.ink, 3)); o.push(line(xs[1], cy, xs[2], cy, C.ink, 3)); o.push(line(xs[2], cy, xo, cy, C.ink, 3)); o.push(line(xo, cy, xh, cy, C.ink, 3));
  xs.forEach((x) => { o.push(line(x, cy - d, x, cy, C.ink, 3)); o.push(line(x, cy, x, cy + d, C.ink, 3)); });
  // hydrogens: C1 has 3 (left, up, down); C2 has 2; C3 has 2
  atom(o, 82, cy, 'H', 14);
  xs.forEach((x) => { atom(o, x, cy - d, 'H', 14); atom(o, x, cy + d, 'H', 14); });
  xs.forEach((x) => atom(o, x, cy, 'C', 17, C.cream));
  atom(o, xo, cy, 'O', 17, '#f3d9c8'); atom(o, xh, cy, 'H', 14);
  o.push(tc(270, 395, 'Every C–H, C–C, C–O and O–H bond is drawn', { size: 15 }));
  o.push(tc(270, 418, 'C forms 4 bonds, O forms 2, H forms 1', { size: 15, weight: 700 }));
  o.push(rect(510, 100, 340, 340, C.tealLight, C.tealDark, 3, 14));
  o.push(t(528, 134, 'Four ways to write it', { size: 18, weight: 700, fill: C.tealDark }));
  kv(o, 528, 150, 108, 200, [['Molecular', 'C₃H₈O'], ['Structural', 'CH₃CH₂CH₂OH'], ['General', 'CₙH₂ₙ₊₁OH with n = 3'], ['Displayed', 'shown at left']], { size: 16, rowH: [60, 60, 60, 60] });
  return finish(o, 440, 'Formula types: propan-1-ol', ['The functional group of an alcohol is –OH. A homologous series has the same functional group and general formula, with members differing by –CH₂–.']);
}
export const figures = [{
  name: '01-propan-1-ol-formula-types', after: '## Four ways to write one molecule', notesAfter: '## Formula types compared (propan-1-ol)',
  check: ['propan-1-ol', 'displayed'], svg: fig(),
  alt: 'The displayed formula of propan-1-ol: a chain of three carbon atoms, with three hydrogens on the first carbon, two on the second and two on the third, and the third carbon bonded to an oxygen that bonds to a hydrogen. Every C–H, C–C, C–O and O–H bond is drawn; carbon forms 4 bonds, oxygen 2 and hydrogen 1. The same molecule written as a molecular formula is C₃H₈O, as a structural formula CH₃CH₂CH₂OH, and by the general formula CₙH₂ₙ₊₁OH with n = 3.',
  caption: 'Propan-1-ol: molecular C₃H₈O, structural CH₃CH₂CH₂OH, general CₙH₂ₙ₊₁OH (n = 3) and the displayed formula.' }];
