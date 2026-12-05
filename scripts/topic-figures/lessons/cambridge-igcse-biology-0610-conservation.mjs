// Cambridge IGCSE Biology 0610 20.4: causes of endangerment and extinction.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'conservation';
export const facts = ['climate change', 'habitat destruction', 'hunting', 'overharvesting', 'pollution', 'introduced species'];
export const figures = [{
  name: '01-causes', after: '## 20.4.3 Why organisms become endangered or extinct',
  svg: grid('Six causes of endangerment and extinction', 'Each one makes deaths exceed births, so numbers fall',
    ['Cause', 'Effect on population'],
    [['Climate change', 'Habitat or food changes faster than the species can move or adapt'],
     ['Habitat destruction', 'Food, shelter and breeding sites removed'],
     ['Hunting', 'Adults killed faster than replaced'],
     ['Overharvesting', 'Resource species removed faster than it reproduces'],
     ['Pollution', 'Organisms killed or breeding reduced'],
     ['Introduced species', 'New predators, competitors or diseases']],
    [280, 620], { W: 960, size: 20 }),
  alt: 'A table of six causes of endangerment and extinction and their effects. Climate change: habitat or food changes faster than the species can move or adapt. Habitat destruction: food, shelter and breeding sites removed. Hunting: adults killed faster than replaced. Overharvesting: resource species removed faster than it reproduces. Pollution: organisms killed or breeding reduced. Introduced species: new predators, competitors or diseases.',
  caption: 'Six causes of endangerment and extinction, and how each affects a population.',
}];
