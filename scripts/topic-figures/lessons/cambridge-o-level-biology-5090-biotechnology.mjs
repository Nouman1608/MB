// Cambridge O Level Biology 5090 16.1: uses of yeast fermentation (lesson and notes agree).
import { C, fork, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'biotechnology';
export const figures = [{
  name: '01-yeast-uses', after: '## Yeast',
  svg: fork('Uses of yeast in biotechnology', 'Fermentation: glucose gives ethanol + carbon dioxide',
    { head: 'Yeast ferments sugar', body: 'Anaerobic respiration, with little or no oxygen', fill: C.cream },
    [
      { head: 'Bread', fill: C.tealLight, body: 'The carbon dioxide makes the dough rise; baking sets the bubbles', then: { head: 'Useful product', body: 'Carbon dioxide', fill: '#d9ead3' } },
      { head: 'Alcoholic drinks and fuel', fill: C.tealLight, body: 'Yeast ferments sugar with no oxygen; the ethanol is collected', then: { head: 'Useful product', body: 'Ethanol', fill: '#d9ead3' } },
    ], { W: 960, size: 18 }),
  alt: 'A box labelled yeast ferments sugar (anaerobic respiration, with little or no oxygen) has two arrows. One goes to bread, where the carbon dioxide makes the dough rise and baking sets the bubbles; the useful product is carbon dioxide. The other goes to alcoholic drinks and fuel, where yeast ferments sugar with no oxygen and the ethanol is collected; the useful product is ethanol.',
  caption: 'Bread uses the carbon dioxide from fermentation; drinks and fuel use the ethanol.',
}];
