// Figure for Cambridge O Level Chemistry 5070, Physical and chemical changes: the single test with examples.
import { C, t, tc, rect, arrow, box, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-physical-and-chemical-changes';
function fig() {
  const o = [];
  box(o, 200, 112, 500, 76, ['The test', 'Has a new substance with a different formula been formed?'], { fill: C.cream, edge: C.olive, size: 17 });
  o.push(arrow(330, 190, 220, 250, { w: 3.5 })); o.push(arrow(570, 190, 680, 250, { w: 3.5 }));
  o.push(t(196, 232, 'No', { size: 19, weight: 700, fill: C.blue })); o.push(t(690, 232, 'Yes', { size: 19, weight: 700, fill: C.rust }));
  o.push(rect(50, 254, 380, 290, '#dfe9f6', C.blue, 3, 14)); o.push(rect(470, 254, 380, 290, '#f3d9c8', C.rust, 3, 14));
  o.push(t(70, 288, 'Physical change', { size: 21, weight: 700, fill: C.blue })); o.push(t(490, 288, 'Chemical change', { size: 21, weight: 700, fill: C.rust }));
  lines(o, 70, 318, ['No new substance; same particles, only arrangement, spacing or movement changes.', ['Examples', { weight: 700 }], 'Iodine subliming on warming', 'Molten wax setting', 'Sodium chloride melting: still Na⁺ and Cl⁻ ions', 'Mixing iron filings and sulfur: iron still magnetic'], 340, { size: 15.5, lh: 1.45 });
  lines(o, 490, 318, ['New substance(s) formed; atoms rearranged; bonds within particles broken and made.', ['Examples', { weight: 700 }], 'Burning methane: CO₂ and H₂O formed', 'Magnesium in hydrochloric acid: hydrogen and magnesium chloride', 'Iron rusting: hydrated iron(III) oxide', 'Heating iron with sulfur: iron(II) sulfide, not magnetic'], 340, { size: 15.5, lh: 1.45 });
  return finish(o, 544, 'Physical or chemical change?', ['Both types conserve mass and both can involve energy changes. Reversible does not mean physical (hydrated copper(II) sulfate), and breaking bonds does not always mean chemical (melting an ionic compound).']);
}
export const figures = [{
  name: '01-physical-or-chemical-test', after: '## The single test', notesAfter: '## The test',
  check: ['new substance', 'iodine', 'rust'], svg: fig(),
  alt: 'A decision diagram. The test: has a new substance with a different formula been formed? If no, the change is physical: no new substance, only arrangement, spacing or movement changes; examples are iodine subliming on warming, molten wax setting, sodium chloride melting and mixing iron filings and sulfur. If yes, the change is chemical: new substances form and bonds within particles are broken and made; examples are burning methane, magnesium in hydrochloric acid, iron rusting and heating iron with sulfur.',
  caption: 'Has a new substance with a different formula formed? No: physical. Yes: chemical.' }];
