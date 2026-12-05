// Cambridge IGCSE Biology 0610 17.1: chromosome number and DNA quantity through one mitotic division.
import { C, hflow, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'mitosis';
export const facts = ['replication', 'daughter', 'chromosome number', '2x'];
export const figures = [{
  name: '01-numbers', after: '## Before and during mitosis',
  svg: hflow('Numbers through one mitotic division', 'The chromosome number never changes in mitosis',
    [{ head: 'Parent cell before replication', body: ['Chromosome number: n', 'DNA quantity: x'], fill: C.tealLight },
     { head: 'After replication', body: ['Chromosome number: n (each chromosome is now two joined copies)', 'DNA quantity: 2x'], fill: C.tealLight },
     { head: 'Each daughter cell', body: ['Chromosome number: n', 'DNA quantity: x'], fill: C.tealLight }],
    { W: 1100, size: 19, gap: 50, foot: ['DNA doubles before mitosis and halves when the cell divides.'] }),
  alt: 'Three boxes joined by arrows. The parent cell before replication has chromosome number n and DNA quantity x. After replication it still has chromosome number n, with each chromosome now two joined copies, and the DNA quantity is 2x. Each daughter cell has chromosome number n and DNA quantity x. DNA doubles before mitosis and halves when the cell divides.',
  caption: 'DNA doubles before mitosis and halves at division; the chromosome number stays the same.',
}];
