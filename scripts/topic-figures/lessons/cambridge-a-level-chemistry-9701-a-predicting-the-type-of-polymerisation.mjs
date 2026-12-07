// Figure for Cambridge A Level Chemistry 9701, Predicting the type of polymerisation: the three questions in order (notes).
import { C, t, tc, bx, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-predicting-the-type-of-polymerisation';
function fig() {
  const o = [];
  bx(o, 50, 110, 330, 80, ['Question 1', 'C=C outside a benzene ring?'], { size: 18, fill: '#fbf1d2', edge: C.olive });
  o.push(arrow(384, 150, 520, 150, { w: 4 })); o.push(tc(452, 138, 'yes', { size: 17, weight: 700, fill: C.tealDark }));
  bx(o, 524, 100, 326, 100, ['ADDITION', 'no by-product; all-carbon backbone', 'other groups become side groups'], { size: 16.5, fill: C.tealLight, edge: C.tealDark });
  o.push(arrow(215, 194, 215, 236, { w: 4 })); o.push(t(228, 222, 'no', { size: 17, weight: 700, fill: C.rust }));
  bx(o, 50, 240, 330, 80, ['Question 2', 'two linkable groups per molecule?'], { size: 18, fill: '#fbf1d2', edge: C.olive });
  o.push(arrow(384, 280, 520, 280, { w: 4 })); o.push(tc(452, 268, 'yes', { size: 17, weight: 700, fill: C.tealDark }));
  bx(o, 524, 215, 326, 130, ['CONDENSATION', 'H₂O or HCl lost at each link', '–OH + –COOH (or –COCl): polyester', '–NH₂ + –COOH (or –COCl): polyamide', 'both groups on one molecule: one monomer'], { size: 15.5, fill: C.tealLight, edge: C.tealDark });
  o.push(arrow(215, 324, 215, 366, { w: 4 })); o.push(t(228, 352, 'no', { size: 17, weight: 700, fill: C.rust }));
  bx(o, 50, 370, 330, 70, ['Question 3', 'neither: no polymer'], { size: 18, fill: '#f6dccc', edge: C.rust });
  return finish(o, 450, 'Addition or condensation?', ['Side groups (–COOCH₃, –CONH₂, –COOH, –OH, –C₆H₅, –Cl, –CN) do not change the type. If you write a by-product for an alkene, or none for a condensation, recheck.']);
}
export const figures = [{ name: '01-three-questions', after: '## Predicting from monomers: a three-question test', svg: fig(),
  alt: 'Flow chart. Question 1: C=C outside a benzene ring? Yes gives addition. If no, question 2: two linkable groups per molecule? Yes gives condensation (OH with COOH or COCl gives a polyester; NH2 with COOH or COCl gives a polyamide; both on one molecule gives a single-monomer polymer). If no, question 3: neither means no polymer.',
  caption: 'Three questions in order: C=C outside a ring gives addition; two linkable groups give condensation; otherwise no polymer.' }];
