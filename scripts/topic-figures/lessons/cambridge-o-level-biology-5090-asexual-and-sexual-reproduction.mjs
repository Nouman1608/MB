// Cambridge O Level Biology 5090 18.1/18.2: asexual and sexual reproduction compared (lesson and notes agree).
import { C, fork, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'asexual-and-sexual-reproduction';
export const figures = [{
  name: '01-comparison', after: '## Comparing the two types',
  svg: fork('Asexual and sexual reproduction', 'Two ways of producing offspring',
    { head: 'Reproduction', body: 'Producing new organisms', fill: C.cream },
    [
      { head: 'Asexual', fill: C.tealLight, body: ['One parent', 'No gametes and no fertilisation', 'Nuclear division: mitosis', 'Offspring genetically identical (clones)', 'No variation'] },
      { head: 'Sexual', fill: '#d9ead3', body: ['Usually two parents', 'Haploid gametes and fertilisation', 'Meiosis to make gametes', 'Offspring genetically different', 'Variation present'] },
    ], { W: 960, size: 18 }),
  alt: 'A box labelled reproduction has two arrows leading to two boxes. Asexual reproduction has one parent, no gametes and no fertilisation, uses mitosis, and the offspring are genetically identical clones with no variation. Sexual reproduction usually has two parents, with haploid gametes and fertilisation, uses meiosis to make gametes, and the offspring are genetically different, so there is variation.',
  caption: 'Asexual reproduction gives clones; sexual reproduction gives variation.',
}];
