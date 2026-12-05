// Cambridge IGCSE Biology 0610 2.1: structures in plant, animal and bacterial cells.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'cell-structure';
export const facts = ['circular dna', 'plasmids', 'cellulose', 'chloroplasts', 'large permanent vacuole'];
export const figures = [{
  name: '01-cell-comparison', after: '## 2.1.1 and 2.1.4 Plant and animal cells: structures and functions',
  svg: grid('Which cell has what', 'Plant, animal and bacterial cells compared',
    ['Structure', 'Plant', 'Animal', 'Bacterial'],
    [['Cell wall', 'Yes (cellulose)', 'No', 'Yes (not cellulose)'],
     ['Cell membrane', 'Yes', 'Yes', 'Yes'],
     ['Nucleus', 'Yes', 'Yes', 'No'],
     ['Cytoplasm', 'Yes', 'Yes', 'Yes'],
     ['Chloroplasts', 'In green parts', 'No', 'No'],
     ['Ribosomes', 'Yes', 'Yes', 'Yes'],
     ['Mitochondria', 'Yes', 'Yes', 'Not in the syllabus list'],
     ['Large permanent vacuole', 'Yes', 'No', 'No'],
     ['Circular DNA', 'No', 'No', 'Yes'],
     ['Plasmids', 'No', 'No', 'Yes']],
    [300, 190, 190, 220], { W: 960, size: 19 }),
  alt: 'A table of structures in plant, animal and bacterial cells. Cell wall: plant yes (cellulose), animal no, bacterial yes (not cellulose). Cell membrane, cytoplasm and ribosomes: yes in all three. Nucleus: yes in plant and animal, no in bacterial. Chloroplasts: in the green parts of plants, no in animal and bacterial. Mitochondria: yes in plant and animal, not in the syllabus list for bacterial. Large permanent vacuole: yes in plant, no in animal and bacterial. Circular DNA and plasmids: only in bacterial cells.',
  caption: 'Plant cells alone have chloroplasts and a large permanent vacuole; bacterial cells have circular DNA and plasmids but no nucleus.',
}];
