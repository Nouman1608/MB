// Cambridge 9700 7.1: the three transport cells compared (from the revision notes' table).
import { gridFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-structure-of-transport-tissues';
export const figures = [
  fig('01-three-transport-cells', '## Relating structure to function (outcome 7.1.4)',
    gridFig('The three transport cells compared', ['Feature', 'Xylem vessel element', 'Sieve tube element', 'Companion cell'], [
      ['Living?', 'No (dead when mature)', 'Yes', 'Yes'],
      ['Nucleus', 'None', 'None', 'Present, large'],
      ['Cytoplasm', 'None', 'Thin layer at the edge', 'Dense'],
      ['Wall', 'Thickened with lignin; pits', 'Cellulose, thin', 'Cellulose, thin'],
      ['End walls', 'Absent or reduced', 'Sieve plates with pores', 'Normal'],
      ['Notable organelles', 'None', 'Few', 'Many mitochondria and ribosomes'],
      ['Connection', 'Pits to neighbouring vessels', 'Plasmodesmata to companion cell', 'Plasmodesmata to sieve tube element'],
    ], { colW: [170, 220, 220, 210], size: 16 }),
    'A table comparing three cells. Xylem vessel element: not living when mature, no nucleus, no cytoplasm, walls thickened with lignin and with pits, end walls absent or reduced, no notable organelles, pits to neighbouring vessels. Sieve tube element: living, no nucleus, a thin layer of cytoplasm at the edge, thin cellulose walls, end walls with sieve plates with pores, few organelles, plasmodesmata to the companion cell. Companion cell: living, a large nucleus, dense cytoplasm, thin cellulose walls, normal end walls, many mitochondria and ribosomes, plasmodesmata to the sieve tube element.',
    'The three transport cells differ in contents, walls, end walls and connections.'),
];
