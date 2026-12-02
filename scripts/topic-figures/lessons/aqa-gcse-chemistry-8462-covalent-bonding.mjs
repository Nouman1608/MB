// Figure for AQA GCSE Chemistry 8462, Covalent bonding: bonds each atom forms and how lines show shared pairs.
import { C, t, tc, rect, circ, line, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-covalent-bonding';
function fig() {
  const o = []; const y0 = 104, w = 148, g = 15, h = 285;
  const atoms = [['H', '1', '1 (to reach 2)', '1', C.tealLight, C.tealDark], ['Cl', '7', '1', '1', C.cream, C.olive], ['O', '6', '2', '2', '#dfe9f6', C.blue], ['N', '5', '3', '3', '#f3d9c8', C.rust], ['C', '4', '4', '4', C.tealLight, C.tealDark]];
  atoms.forEach(([s, out, need, bonds, fill, edge], i) => {
    const x = 50 + i * (w + g);
    o.push(rect(x, y0, w, h, fill, edge, 3, 14));
    o.push(tc(x + w / 2, y0 + 60, s, { size: 42, weight: 700, fill: edge }));
    lines(o, x + 14, y0 + 100, [['Outer electrons', { weight: 700, fill: edge }], out, ['Needs', { weight: 700, fill: edge }], need], w - 24, { size: 15, lh: 1.3 });
    o.push(rect(x + 14, y0 + h - 56, w - 28, 42, '#ffffff', edge, 2.5, 10));
    o.push(tc(x + w / 2, y0 + h - 28, 'Usual bonds: ' + bonds, { size: 14.5, weight: 700 }));
  });
  const y1 = y0 + h + 36;
  o.push(rect(50, y1, 800, 190, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, y1 + 34, 'One line = one shared pair of electrons', { size: 18, weight: 700 }));
  [['Single bond', 1, 'one shared pair'], ['Double bond', 2, 'two shared pairs'], ['Triple bond', 3, 'three shared pairs']].forEach(([n, k, d], i) => {
    const cx = 160 + i * 270;
    for (let j = 0; j < k; j++) o.push(line(cx - 40, y1 + 90 + (j - (k - 1) / 2) * 12, cx + 40, y1 + 90 + (j - (k - 1) / 2) * 12, C.ink, 3.5));
    o.push(circ(cx - 52, y1 + 90, 20, C.tealLight, C.tealDark, 3)); o.push(circ(cx + 52, y1 + 90, 20, C.tealLight, C.tealDark, 3));
    o.push(tc(cx, y1 + 150, n, { size: 17, weight: 700 })); o.push(tc(cx, y1 + 174, d, { size: 15 }));
  });
  return finish(o, y1 + 190, 'How many covalent bonds does each atom form?', ['The number of bonds equals the number of electrons the atom needs to fill its outer shell. Check every diagram against this table.']);
}
export const figures = [{
  name: '01-bonds-per-atom', after: '## Why atoms share, and how many bonds each forms', svg: fig(),
  alt: 'Five cards, one per atom. Hydrogen: 1 outer electron, needs 1 to reach 2, usually forms 1 bond. Chlorine: 7 outer electrons, needs 1, forms 1 bond. Oxygen: 6 outer electrons, needs 2, forms 2 bonds. Nitrogen: 5 outer electrons, needs 3, forms 3 bonds. Carbon: 4 outer electrons, needs 4, forms 4 bonds. Below, one line between two atoms is a single bond with one shared pair of electrons, two lines a double bond with two shared pairs, and three lines a triple bond with three shared pairs.',
  caption: 'Atoms form as many covalent bonds as the electrons they need; each line is one shared pair.' }];
