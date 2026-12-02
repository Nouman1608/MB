// Cambridge 9700 7.2: cohesion-tension chain (from the revision notes).
import { rowsFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-transport-mechanisms';
export const figures = [
  fig('01-cohesion-tension-chain', '## Up the xylem: cohesion-tension',
    rowsFig('Cohesion-tension in six steps', [
      { head: '1. Evaporation', text: 'Water evaporates from mesophyll cell walls.' },
      { head: '2. Replacement', text: 'Water is drawn from leaf xylem to replace it.' },
      { head: '3. Tension', text: 'Pressure at the top of the xylem falls: the column is under tension.' },
      { head: '4. Cohesion', text: 'Hydrogen bonds between water molecules let the whole column be pulled up.' },
      { head: '5. Adhesion', text: 'Hydrogen bonds between water and cellulose support the column.' },
      { head: '6. Lignin', text: 'Lignin stops the vessels collapsing.' },
    ], { per: 3 }),
    'Six boxes in order: water evaporates from mesophyll cell walls; water is drawn from leaf xylem to replace it; pressure at the top of the xylem falls so the column is under tension; cohesion, the hydrogen bonds between water molecules, lets the whole column be pulled up; adhesion, the hydrogen bonds between water and cellulose, supports the column; lignin stops the vessels collapsing.',
    'Evaporation from the leaf creates tension that pulls a cohesive water column up the xylem.'),
];
