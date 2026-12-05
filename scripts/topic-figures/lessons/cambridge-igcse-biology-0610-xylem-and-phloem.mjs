// Cambridge IGCSE Biology 0610 8.1: positions of xylem and phloem in a non-woody dicotyledonous plant (Core).
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'xylem-and-phloem';
export const facts = ['root', 'stem', 'leaf', 'xylem', 'phloem', 'upper side', 'lower side'];
export const figures = [{
  name: '01-positions', after: '## Finding xylem and phloem (8.1.2)',
  svg: grid('Where xylem and phloem are found', 'In a non-woody dicotyledonous plant',
    ['Organ', 'Xylem', 'Phloem'],
    [['Root', 'Central star or cross', 'Patches between the arms of the star'],
     ['Stem', 'Inner side of each bundle', 'Outer side of each bundle'],
     ['Leaf vein or midrib', 'Upper side', 'Lower side']],
    [250, 330, 330], { W: 960, size: 20 }),
  alt: 'A table of the positions of xylem and phloem. In a root, the xylem forms a central star or cross and the phloem lies in patches between the arms of the star. In a stem, the xylem is on the inner side of each bundle and the phloem on the outer side. In a leaf vein or midrib, the xylem is on the upper side and the phloem on the lower side.',
  caption: 'Xylem is central in a root, on the inner side of a stem bundle and on the upper side of a leaf vein; phloem is outer in a stem and lower in a leaf vein.',
}];
