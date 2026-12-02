// Cambridge O Level Biology 5090 2.1: structures named for animal, plant and bacterial cells (lesson and notes agree).
import { C, fork, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'cell-structure-and-function';
export const figures = [{
  name: '01-structures', after: '## The bacterial cell',
  svg: fork('Structures named for each cell type', 'Learn these for animal, plant and bacterial cells',
    { head: 'Cells', body: 'Three types to know', fill: C.cream },
    [
      { head: 'Animal cell', fill: C.tealLight, body: ['Ribosomes', 'Mitochondria', 'Nucleus', 'Cytoplasm', 'Cell membrane'] },
      { head: 'Plant cell', fill: C.tealLight, body: ['All the animal cell structures, plus:', 'Chloroplasts', 'Sap vacuole', 'Cellulose cell wall'] },
      { head: 'Bacterial cell', fill: C.tealLight, body: ['Ribosomes', 'Circular DNA and plasmids', 'Cytoplasm', 'Cell membrane', 'Cell wall'] },
    ], { W: 1100, size: 18 }),
  alt: 'A box labelled cells has three arrows leading to three boxes. The animal cell has ribosomes, mitochondria, nucleus, cytoplasm and cell membrane. The plant cell has all the animal cell structures plus chloroplasts, a sap vacuole and a cellulose cell wall. The bacterial cell has ribosomes, circular DNA and plasmids, cytoplasm, a cell membrane and a cell wall.',
  caption: 'The structures to learn for animal, plant and bacterial cells.',
}];
