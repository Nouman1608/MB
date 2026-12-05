// Cambridge IGCSE Biology 0610 3.2: plant cells in three solutions (Extended).
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'osmosis';
export const facts = ['turgid', 'flaccid', 'plasmolysed', 'turgor pressure', 'water potential'];
export const figures = [{
  name: '01-plant-cells', after: '## 3.2.7 to 3.2.9 Water potential -- Extended only',
  svg: grid('Plant cells in three solutions', 'Extended only: the direction of net water movement depends on water potential',
    ['Outside solution', 'Water potential compared with cell sap', 'Water moves', 'Cell becomes'],
    [['Pure water or very dilute', 'Higher', 'In', 'Turgid; high turgor pressure'],
     ['Same', 'Equal', 'No net movement', 'No change'],
     ['Concentrated', 'Lower', 'Out', 'Flaccid, then plasmolysed']],
    [230, 250, 190, 250], { W: 960, size: 19 }),
  alt: 'A table of plant cells in three outside solutions. In pure water or a very dilute solution, the water potential is higher than the cell sap, water moves in, and the cell becomes turgid with high turgor pressure. In a solution with the same water potential, there is no net movement of water and no change. In a concentrated solution, the water potential is lower, water moves out, and the cell becomes flaccid and then plasmolysed.',
  caption: 'Water enters a plant cell from a higher water potential and leaves into a lower one.',
}];
