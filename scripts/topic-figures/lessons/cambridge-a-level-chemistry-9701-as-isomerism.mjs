// Figure for Cambridge A Level Chemistry 9701 (AS), Isomerism: classification tree with example pairs (notes table).
import { C, t, tc, bx, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-isomerism';
function fig() {
  const o = [];
  bx(o, 350, 105, 200, 50, ['Isomers'], { size: 19, fill: '#fbf1d2', edge: C.olive });
  bx(o, 100, 205, 400, 76, ['Structural isomers', 'same molecular formula,', 'different structural formula'], { size: 15, fill: C.tealLight, edge: C.tealDark });
  bx(o, 560, 205, 290, 76, ['Stereoisomers', 'same structural formula,', 'different arrangement in space'], { size: 15, fill: '#d9e4f3', edge: C.blue });
  o.push(arrow(450, 158, 300, 201, { w: 3 })); o.push(arrow(450, 158, 705, 201, { w: 3 }));
  const leaves = [['Chain', 'butane /', 'methylpropane'], ['Positional', 'propan-1-ol /', 'propan-2-ol'], ['Functional group', 'ethanoic acid /', 'methyl methanoate'], ['Cis/trans', 'cis- / trans-', 'pent-2-ene'], ['Optical', 'two enantiomers of', '2-chlorobutane']];
  leaves.forEach((l, i) => {
    const x = 50 + i * 164, st = i < 3;
    bx(o, x, 350, 152, 90, l, { size: 14.5, fill: st ? '#f7fbfa' : '#f3f7fc', edge: st ? C.tealDark : C.blue });
    const tx = i < 3 ? [150, 300, 450][i] : [660, 760][i - 3];
    o.push(arrow(i < 3 ? 300 : 705, 284, x + 76, 346, { w: 2.5 }));
  });
  return finish(o, 460, 'Types of isomerism', ['Chain isomers differ in carbon skeleton; positional isomers in the position of the group; functional group isomers have different functional groups (for example C₂H₄O₂). Cis/trans needs restricted rotation; optical needs a chiral centre.']);
}
export const figures = [{ name: '01-family-tree', after: '## The family tree', svg: fig(),
  alt: 'Isomer family tree. Structural isomers: chain (butane and methylpropane), positional (propan-1-ol and propan-2-ol), functional group (ethanoic acid and methyl methanoate). Stereoisomers: cis/trans (cis- and trans-pent-2-ene) and optical (two enantiomers of 2-chlorobutane).',
  caption: 'Classification of isomers with an example pair for each type.' }];
