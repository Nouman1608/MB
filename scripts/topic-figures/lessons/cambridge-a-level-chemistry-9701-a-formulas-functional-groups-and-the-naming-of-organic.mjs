// Figure for Cambridge A Level Chemistry 9701, Formulas, functional groups and naming: new A Level classes (notes table).
import { C, t, tc, rect, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-formulas-functional-groups-and-the-naming-of-organic';
function fig() {
  const o = [];
  const rows = [['arene', 'benzene ring', 'C₆H₆', 'benzene'], ['halogenoarene', 'X on the ring', 'C₆H₅Cl', 'chlorobenzene'], ['phenol', '–OH on the ring', 'C₆H₅OH', 'phenol'],
    ['acyl chloride', '–COCl', 'CH₃CH₂COCl', 'propanoyl chloride'], ['secondary / tertiary amine', '–NHR / –NR₂', '(CH₃)₂NH', 'naming not required'],
    ['amide', '–CONH₂, –CONHR, –CONR₂', 'CH₃CH₂CONH₂', 'propanamide'], ['amino acid', '–NH₂ and –COOH', 'H₂NCH₂COOH', '2-aminoethanoic acid']];
  const cx = [40, 265, 485, 645];
  const heads = ['Class', 'Group', 'Example', 'Name'];
  o.push(rect(40, 100, 820, 40, C.tealDark, C.tealDark, 2, 8));
  heads.forEach((h, i) => o.push(t(cx[i] + 12, 127, h, { size: 17, weight: 700, fill: '#ffffff' })));
  rows.forEach((r, k) => {
    const y = 146 + k * 52;
    o.push(rect(40, y, 820, 46, k % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    r.forEach((c, i) => o.push(t(cx[i] + 12, y + 30, c, { size: 15.5, weight: i === 0 ? 700 : 400, fill: i === 0 ? C.tealDark : C.ink })));
  });
  return finish(o, 146 + rows.length * 52, 'New A Level classes of compound', ['Each class is recognised by its functional group; classify first, then name. Naming of secondary and tertiary amines is not required.']);
}
export const figures = [{ name: '01-new-classes', after: '## Naming aliphatic compounds: the new classes', svg: fig(),
  alt: 'Table of new A Level classes with group and example: arene (benzene ring, C6H6, benzene); halogenoarene (X on the ring, C6H5Cl, chlorobenzene); phenol (-OH on the ring, C6H5OH, phenol); acyl chloride (-COCl, CH3CH2COCl, propanoyl chloride); secondary or tertiary amine (-NHR or -NR2, (CH3)2NH, naming not required); amide (CH3CH2CONH2, propanamide); amino acid (-NH2 and -COOH, H2NCH2COOH, 2-aminoethanoic acid).',
  caption: 'New A Level classes of organic compound, with the functional group, an example and its name.' }];
