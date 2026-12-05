// Cambridge IGCSE Biology 0610 1.3: classifying arthropods by counting legs, body parts and antennae.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'features-of-organisms';
export const facts = ['insects', 'arachnids', 'crustaceans', 'myriapods', 'jointed legs', 'segmented body', 'exoskeleton', '2 pairs'];
export const figures = [{
  name: '01-arthropods', after: '## 1.3.2 Groups of arthropods: count first',
  svg: grid('Arthropods: count first', 'All have jointed legs, a segmented body and an exoskeleton',
    ['Group', 'Legs', 'Body parts', 'Antennae'],
    [['Insects', '3 pairs (6)', '3', '1 pair'],
     ['Arachnids', '4 pairs (8)', '2', 'None'],
     ['Crustaceans', 'More than 4 pairs (more than 8)', 'Fused head and thorax', '2 pairs'],
     ['Myriapods', '1 or 2 pairs per segment', 'Many segments', '1 pair']],
    [190, 290, 250, 170], { W: 960, size: 19 }),
  alt: 'A table for arthropods, all of which have jointed legs, a segmented body and an exoskeleton. Insects have 3 pairs of legs (6), 3 body parts and 1 pair of antennae. Arachnids have 4 pairs of legs (8), 2 body parts and no antennae. Crustaceans have more than 4 pairs of legs (more than 8), a fused head and thorax and 2 pairs of antennae. Myriapods have 1 or 2 pairs of legs per segment, many segments and 1 pair of antennae.',
  caption: 'Arthropod groups are separated by counting legs, body parts and antennae.',
}];
