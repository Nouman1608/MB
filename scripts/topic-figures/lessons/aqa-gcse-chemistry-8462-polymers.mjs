// Figure for AQA GCSE Chemistry 8462, Polymers: the repeat unit of poly(ethene) and why polymers are solids.
import { C, t, tc, circ, line, card, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-polymers';
function fig() {
  const o = []; const y0 = 100, h = 430;
  card(o, 50, y0, 470, h, 'Poly(ethene): the repeat unit', C.tealLight, C.tealDark);
  const c1 = 235, c2 = 335, cy = 290;
  o.push(line(135, cy, 455, cy, C.ink, 4));
  [c1, c2].forEach((x) => { o.push(line(x, cy - 80, x, cy + 80, C.ink, 4)); });
  [c1, c2].forEach((x) => [-80, 80].forEach((dy) => { o.push(circ(x, cy + dy, 17, '#dfe9f6', C.blue, 2.5)); o.push(tc(x, cy + dy + 6, 'H', { size: 17, weight: 700, fill: C.blue })); }));
  [c1, c2].forEach((x) => { o.push(circ(x, cy, 20, '#ffffff', C.ink, 3)); o.push(tc(x, cy + 7, 'C', { size: 20, weight: 700 })); });
  o.push(`<path d="M195,175 L175,175 L175,405 L195,405" fill="none" stroke="${C.rust}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`);
  o.push(`<path d="M375,175 L395,175 L395,405 L375,405" fill="none" stroke="${C.rust}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`);
  o.push(t(404, 428, 'n', { size: 28, weight: 700, fill: C.rust, italic: true }));
  o.push(tc(285, 464, 'Repeat unit: C₂H₄', { size: 18, weight: 700 }));
  o.push(tc(285, 494, 'The bond lines pass through the brackets.', { size: 15, fill: C.muted }));
  card(o, 550, y0, 300, h, 'Reading a polymer diagram', C.cream, C.olive);
  let y = y0 + 66;
  [['Square brackets', 'round the repeat unit.'], ['The letter n', 'after the second bracket: a very large number of repeat units.'], ['Strong covalent bonds', 'link the atoms along each molecule.'], ['Intermolecular forces', 'between the very large molecules are relatively strong, so a polymer is a solid at room temperature.']].forEach(([a, b]) => { y = lines(o, 570, y, [[a, { weight: 700, fill: C.olive }], b], 262, { size: 16, lh: 1.35 }) + 12; });
  return finish(o, y0 + h, 'Polymers: very large molecules', ['A polymer is separate long molecules. A giant covalent structure is one continuous network.']);
}
export const figures = [{
  name: '01-polymer-repeat-unit', after: '## Recognising polymers from diagrams', svg: fig(),
  alt: 'Left: the repeat unit of poly(ethene), two carbon atoms joined by a single bond, each with two hydrogen atoms, inside square brackets with bond lines passing through the brackets and the letter n after the second bracket; the repeat unit is C2H4. Right: how to read a polymer diagram. Square brackets round the repeat unit, n after the second bracket for a very large number of repeat units, strong covalent bonds along each molecule, and relatively strong intermolecular forces between the very large molecules so a polymer is a solid at room temperature.',
  caption: 'Poly(ethene): the repeat unit C₂H₄ in brackets with n, and why polymers are solids.' }];
