// Cambridge IGCSE Biology 0610 16.2: sexual and asexual reproduction compared.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'sexual-reproduction';
export const facts = ['genetically different', 'genetically identical', 'slower', 'faster', 'fertilisation'];
export const figures = [{
  name: '01-sexual-vs-asexual', after: '## Comparing the two methods',
  svg: grid('Sexual and asexual reproduction', 'Side by side',
    ['Feature', 'Sexual', 'Asexual'],
    [['Parents', 'Usually two', 'One'],
     ['Gametes and fertilisation', 'Yes', 'No'],
     ['Offspring', 'Genetically different from each other', 'Genetically identical'],
     ['Speed', 'Slower', 'Faster'],
     ["Population's ability to adapt", 'Higher', 'Lower']],
    [300, 330, 270], { W: 960, size: 20 }),
  alt: 'A table comparing sexual and asexual reproduction. Sexual reproduction usually has two parents, involves gametes and fertilisation, gives offspring that are genetically different from each other, is slower, and gives the population a higher ability to adapt. Asexual reproduction has one parent, no gametes or fertilisation, gives genetically identical offspring, is faster, and gives the population a lower ability to adapt.',
  caption: 'Sexual reproduction gives genetically different offspring; asexual reproduction is faster but gives genetically identical offspring.',
}];
