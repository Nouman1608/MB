// Figure for AQA GCSE Chemistry 8462, Chemical bonds: where each strong bond occurs and what attracts what.
import { tableRows, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-chemical-bonds';
function fig() {
  const o = [];
  const y = tableRows(o, ['', 'Ionic', 'Covalent', 'Metallic'], [150, 215, 215, 220], [
    ['Occurs in', 'Compounds of a metal with a non-metal', 'Most non-metal elements; compounds of non-metals', 'Metallic elements and alloys'],
    ['Electrons', 'Transferred from metal atoms to non-metal atoms', 'A pair is shared between two atoms', 'Outer electrons become delocalised'],
    ['Positive charge', 'Positive metal ions', 'The nuclei of the two bonded atoms', 'Positive metal ions'],
    ['Negative charge', 'Negative non-metal ions', 'The shared pair of electrons', 'The delocalised electrons'],
  ], { y0: 104, size: 16 });
  return finish(o, y, 'The three strong chemical bonds', ['All three are electrostatic attraction between opposite charges. Group 0 atoms stay separate: there are no strong bonds between them.']);
}
export const figures = [{
  name: '01-three-bond-types', after: '## Step 2: explain the bond with electrostatic forces', svg: fig(),
  alt: 'Table comparing ionic, covalent and metallic bonding. Ionic occurs in compounds of a metal with a non-metal, electrons are transferred from metal atoms to non-metal atoms, the positive charge is on positive metal ions and the negative charge on negative non-metal ions. Covalent occurs in most non-metal elements and compounds of non-metals, a pair of electrons is shared between two atoms, the positive charge is the nuclei of the two bonded atoms and the negative charge is the shared pair. Metallic occurs in metallic elements and alloys, outer electrons become delocalised, the positive charge is on positive metal ions and the negative charge is the delocalised electrons.',
  caption: 'Ionic, covalent and metallic bonds: where they occur, what happens to the electrons and what attracts what.' }];
