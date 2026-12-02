// Figure for Cambridge O Level Chemistry 5070, Experimental design: solvent, solute, solution, residue and filtrate.
import { C, t, tc, rect, line, arrow, box, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-experimental-design';
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 470, '#ffffff', C.panelEdge, 2.5, 14));
  box(o, 300, 120, 300, 56, ['salt + sand + water, stirred'], { fill: C.cream, edge: C.olive, head: true, size: 17 });
  o.push(line(450, 178, 450, 218, C.ink, 3.5)); o.push(t(466, 205, 'filter', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(arrow(450, 218, 240, 272, { w: 3.5 })); o.push(arrow(450, 218, 660, 272, { w: 3.5 }));
  box(o, 100, 276, 260, 76, ['residue', 'sand (stays on the filter)'], { fill: C.teal, edge: C.tealDark, size: 16 });
  box(o, 530, 276, 260, 96, ['filtrate', 'salt solution', 'solute = salt, solvent = water'], { fill: '#dfe9f6', edge: C.blue, size: 16 });
  o.push(arrow(660, 374, 660, 424, { w: 3.5 })); o.push(t(676, 406, 'evaporate', { size: 17, weight: 700, fill: C.tealDark }));
  box(o, 530, 430, 260, 76, ['residue', 'salt (left behind)'], { fill: C.teal, edge: C.tealDark, size: 16 });
  lines(o, 80, 400, [['The filtrate goes through; the residue remains.', { weight: 700, fill: C.tealDark }], 'The same experiment gives two different residues: residue describes what stays behind in a process, not one particular substance.'], 400, { size: 16, lh: 1.4 });
  return finish(o, 570, 'Residue and filtrate in a separation', ['Solvent: dissolves a solute. Solute: dissolved in a solvent. Solution: solute(s) dissolved in a solvent. The filtrate can still contain dissolved substances.']);
}
export const figures = [{
  name: '01-residue-and-filtrate-flow', after: '## The six terms, used precisely', notesAfter: '## Linking the terms',
  check: ['residue', 'filtrate', 'solute', 'solvent'], svg: fig(),
  alt: 'Flow chart. A mixture of salt, sand and water, stirred, is filtered. The residue is the sand that stays on the filter. The filtrate is the salt solution, in which the solute is salt and the solvent is water. Evaporating the filtrate leaves a second residue, the salt. The filtrate goes through; the residue remains. The same experiment produces two different residues.',
  caption: 'Filtering salt, sand and water gives a sand residue and a salt-solution filtrate; evaporating that leaves a salt residue.' }];
