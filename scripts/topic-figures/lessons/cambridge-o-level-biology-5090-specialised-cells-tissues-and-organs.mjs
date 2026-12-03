// Cambridge O Level Biology 5090 2.2: levels of organisation (examples common to lesson and notes).
import { C, hflow, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'specialised-cells-tissues-and-organs';
export const figures = [{
  name: '01-levels', after: '## Cell, tissue, organ, organ system, organism',
  svg: hflow('Levels of organisation', 'Each level is made of the one before it', [
    { head: 'Cell', body: ['Guard cell', 'Sperm cell'], fill: C.cream },
    { head: 'Tissue', body: ['Xylem', 'Phloem', 'Muscle tissue', 'Blood'], fill: C.tealLight },
    { head: 'Organ', body: ['Leaf', 'Root', 'Stem', 'Heart', 'Lung', 'Stomach'], fill: C.tealLight },
    { head: 'Organ system', body: ['Digestive system', 'Circulatory system'], fill: C.tealLight },
    { head: 'Organism', body: ['A complete living thing'], fill: '#d9ead3' },
  ], { W: 1300, gap: 40 }),
  alt: 'Five boxes joined by arrows from left to right. Cell: for example guard cell and sperm cell. Tissue: for example xylem, phloem, muscle tissue and blood. Organ: for example leaf, root, stem, heart, lung and stomach. Organ system: for example digestive system and circulatory system. Organism: a complete living thing.',
  caption: 'Cells make tissues, tissues make organs, organs make organ systems, and organ systems make an organism.',
}];
