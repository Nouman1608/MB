// Cambridge IGCSE Biology 0610 12.1: the seven uses of energy and where each applies.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'respiration';
export const facts = ['muscle contraction', 'protein synthesis', 'cell division', 'active transport', 'growth', 'nerve impulses', 'constant body temperature', 'root hair cells'];
export const figures = [{
  name: '01-uses-of-energy', after: '### Applying the list',
  svg: grid('The seven uses of energy', 'Which organisms use energy from respiration for each',
    ['Use of energy', 'Animals (such as humans)', 'Plants', 'Yeast'],
    [['Muscle contraction', 'Yes', 'No', 'No'],
     ['Protein synthesis', 'Yes', 'Yes', 'Yes'],
     ['Cell division', 'Yes', 'Yes', 'Yes'],
     ['Active transport', 'Yes', 'Yes (root hair cells taking up ions)', 'Yes'],
     ['Growth', 'Yes', 'Yes', 'Yes'],
     ['Passage of nerve impulses', 'Yes', 'No', 'No'],
     ['Maintenance of a constant body temperature', 'Mammals and birds', 'No', 'No']],
    [300, 210, 270, 120], { W: 960, size: 18 }),
  alt: 'A table of the seven uses of energy. Muscle contraction: animals yes, plants no, yeast no. Protein synthesis: yes in all three. Cell division: yes in all three. Active transport: yes in animals, yes in plants as root hair cells taking up ions, and yes in yeast. Growth: yes in all three. Passage of nerve impulses: animals yes, plants no, yeast no. Maintenance of a constant body temperature: mammals and birds, but not plants or yeast.',
  caption: 'Muscle contraction, nerve impulses and a constant body temperature apply to animals only; the other uses apply to plants and yeast too.',
}];
