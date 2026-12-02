// Cambridge 9700 7.2: cohesion-tension chain (from the revision notes).
import { rowsFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-transport-mechanisms';
export const figures = [
  fig('01-cohesion-tension-chain', '## Up the xylem: cohesion-tension',
    rowsFig('Cohesion-tension: four steps and two supports', [
      { head: '1. Evaporation', text: 'Water evaporates from mesophyll cell walls.' },
      { head: '2. Replacement', text: 'Water is drawn from leaf xylem to replace it.' },
      { head: '3. Tension', text: 'Pressure at the top of the xylem falls: the column is under tension.' },
      { head: '4. Cohesion', text: 'Hydrogen bonds between water molecules let the whole column be pulled up.' },
    ], { per: 4, size: 16, gapX: 30, foot: 'Support: adhesion (hydrogen bonds between water and cellulose) supports the column. Support: lignin stops the vessels collapsing.' }),
    'Four boxes in order, then a note of two supports: water evaporates from mesophyll cell walls; water is drawn from leaf xylem to replace it; pressure at the top of the xylem falls so the column is under tension; cohesion, the hydrogen bonds between water molecules, lets the whole column be pulled up. Supports: adhesion, the hydrogen bonds between water and cellulose, supports the column, and lignin stops the vessels collapsing.',
    'Evaporation from the leaf creates tension that pulls a cohesive water column up the xylem.'),
];
