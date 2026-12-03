// Figure for Cambridge O Level Chemistry 5070, Polymers: addition polymerisation of ethene.
import { C, t, tc, rect, line, arrow, atom, tbl, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-polymers';
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 286, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 132, 'Addition polymerisation: C=C becomes C–C', { size: 18, weight: 700, fill: C.tealDark }));
  const cy = 235, d = 48;
  // monomer: ethene, double bond
  const m1 = 150, m2 = 220;
  o.push(line(m1, cy - 4, m2, cy - 4, C.ink, 3)); o.push(line(m1, cy + 4, m2, cy + 4, C.ink, 3));
  [[m1, -1], [m2, 1]].forEach(([x, s]) => [-1, 1].forEach((v) => { o.push(line(x, cy, x + s * 34, cy + v * d, C.ink, 3)); }));
  [[m1, -1], [m2, 1]].forEach(([x, s]) => [-1, 1].forEach((v) => atom(o, x + s * 34, cy + v * d, 'H', 14)));
  [m1, m2].forEach((x) => atom(o, x, cy, 'C', 17, C.cream));
  o.push(tc(185, 336, 'ethene monomer, CH₂=CH₂', { size: 15, weight: 700 }));
  o.push(tc(185, 352, 'n molecules', { size: 14, fill: C.muted }));
  o.push(arrow(300, cy, 400, cy, { w: 4 }));
  // repeat unit with extension bonds and brackets
  const r1 = 520, r2 = 590;
  o.push(line(r1, cy, r2, cy, C.ink, 3));
  [[r1, -1], [r2, 1]].forEach(([x, s]) => [-1, 1].forEach((v) => o.push(line(x, cy, x + s * 34, cy + v * d, C.ink, 3))));
  o.push(line(r1 - 82, cy, r1, cy, C.ink, 3)); o.push(line(r2, cy, r2 + 82, cy, C.ink, 3));
  [[r1, -1], [r2, 1]].forEach(([x, s]) => [-1, 1].forEach((v) => atom(o, x + s * 34, cy + v * d, 'H', 14)));
  [r1, r2].forEach((x) => atom(o, x, cy, 'C', 17, C.cream));
  o.push(line(r1 - 62, cy - 72, r1 - 62, cy + 72, C.blue, 3.5)); o.push(line(r2 + 62, cy - 72, r2 + 62, cy + 72, C.blue, 3.5));
  o.push(t(r2 + 72, cy + 76, 'n', { size: 24, weight: 700, fill: C.blue }));
  o.push(tc(555, 346, 'repeat unit of poly(ethene): no C=C', { size: 15, weight: 700 }));
  const y = tbl(o, ['Monomer', 'Formula', 'Polymer', 'Repeat unit'], [180, 200, 200, 220], [
    ['Ethene', 'CH₂=CH₂', 'poly(ethene)', '–[CH₂–CH₂]–'], ['Propene', 'CH₂=CHCH₃', 'poly(propene)', '–[CH₂–CH(CH₃)]–'], ['Chloroethene', 'CH₂=CHCl', 'poly(chloroethene)', '–[CH₂–CHCl]–']], { x0: 50, y0: 408, size: 16 });
  return finish(o, y, 'Making an addition polymer', ['Addition polymerisation: alkene monomers join with no other product. The repeat unit has the same molecular formula as its monomer and contains no C=C. Side groups (CH₃, Cl) hang off the chain.']);
}
export const figures = [{
  name: '01-ethene-to-poly-ethene', after: '### From alkene to repeat unit', notesAfter: '## Addition polymerisation',
  check: ['poly(ethene)', 'repeat unit'], svg: fig(),
  alt: 'Displayed formulas showing addition polymerisation. An ethene monomer, two carbons joined by a double bond with four hydrogens, joins with others to form poly(ethene). In the repeat unit the double bond has become a single bond, each carbon keeps two hydrogens, and extension bonds run through square brackets with n as the number of repeat units. A table lists ethene, CH₂=CH₂, giving poly(ethene) with repeat unit –[CH₂–CH₂]–; propene, CH₂=CHCH₃, giving poly(propene), –[CH₂–CH(CH₃)]–; and chloroethene, CH₂=CHCl, giving poly(chloroethene), –[CH₂–CHCl]–.',
  caption: 'Addition polymerisation: the C=C of ethene becomes C–C in the repeat unit of poly(ethene).' }];
