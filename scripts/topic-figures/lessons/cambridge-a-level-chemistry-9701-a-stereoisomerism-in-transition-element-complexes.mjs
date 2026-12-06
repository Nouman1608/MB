// Figure for Cambridge A Level Chemistry 9701, Stereoisomerism in complexes: cis and trans [Pt(NH3)2Cl2] (notes: square planar, polarity by bond dipoles).
import { C, t, tc, atomAt, arm, finish, rect } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-stereoisomerism-in-transition-element-complexes';
function sq(o, cx, cy, ligs) {
  const D = [[0, -88], [88, 0], [0, 88], [-88, 0]];
  ligs.forEach((l, i) => arm(o, cx, cy, D[i][0], D[i][1], 'plain', 24, 28));
  ligs.forEach((l, i) => atomAt(o, cx + D[i][0], cy + D[i][1], l, { r: 28, size: l === 'Cl' ? 20 : 15, fill: l === 'Cl' ? '#d9ecd0' : '#ffffff' }));
  atomAt(o, cx, cy, 'Pt', { r: 26, size: 20, fill: '#fbf1d2' });
}
function fig() {
  const o = [];
  o.push(rect(50, 110, 390, 400, '#ffffff', C.panelEdge, 2.5, 14)); o.push(rect(460, 110, 390, 400, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(245, 148, 'cis-[Pt(NH₃)₂Cl₂]', { size: 20, weight: 700, fill: C.rust })); o.push(tc(655, 148, 'trans-[Pt(NH₃)₂Cl₂]', { size: 20, weight: 700, fill: C.blue }));
  sq(o, 245, 295, ['Cl', 'Cl', 'NH₃', 'NH₃']); sq(o, 655, 295, ['Cl', 'NH₃', 'Cl', 'NH₃']);
  o.push(tc(245, 430, 'Cl–Pt–Cl angle 90°', { size: 16 })); o.push(tc(245, 458, 'dipoles do not cancel: polar', { size: 16, weight: 700, fill: C.rust }));
  o.push(tc(655, 430, 'Cl–Pt–Cl angle 180°', { size: 16 })); o.push(tc(655, 458, 'dipoles cancel: non-polar', { size: 16, weight: 700, fill: C.blue }));
  o.push(tc(245, 488, 'identical ligands adjacent', { size: 15, fill: C.muted })); o.push(tc(655, 488, 'identical ligands opposite', { size: 15, fill: C.muted }));
  return finish(o, 520, 'Square planar complexes: cis and trans', ['[Pt(NH₃)₂Cl₂] is square planar with cis/trans isomers but no optical isomers, so 2 stereoisomers in total. A polar isomer is expected to be more soluble in a polar solvent such as water.']);
}
export const figures = [{ name: '01-cis-trans', after: '## Geometrical (cis/trans) isomerism', svg: fig(),
  alt: 'Two square planar [Pt(NH3)2Cl2] isomers. In cis, the two Cl ligands are adjacent at 90 degrees and the bond dipoles do not cancel, so it is polar. In trans, the two Cl ligands are opposite at 180 degrees and the dipoles cancel, so it is non-polar.',
  caption: 'cis- and trans-[Pt(NH₃)₂Cl₂]: the cis isomer is polar; in the trans isomer the bond dipoles cancel.' }];
