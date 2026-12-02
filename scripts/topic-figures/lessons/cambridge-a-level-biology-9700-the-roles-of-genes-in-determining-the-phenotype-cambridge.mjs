// Cambridge 9700 16.2: expected ratios to recognise (from the revision notes' table).
import { gridFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-the-roles-of-genes-in-determining-the-phenotype-cambridge';
export const figures = [
  fig('01-expected-ratios', '## Recognising the type of cross',
    gridFig('Expected ratios to recognise', ['Cross', 'Ratio'], [
      ['Aa × Aa (dominance)', '3 : 1'],
      ['Aa × aa (test cross)', '1 : 1'],
      ['Codominant heterozygotes crossed', '1 : 2 : 1'],
      ['AaBb × AaBb (unlinked)', '9 : 3 : 3 : 1'],
      ['AaBb × aabb (unlinked test cross)', '1 : 1 : 1 : 1'],
      ['Linked test cross', 'Two large parental classes, two small recombinant classes'],
      ['Epistasis', '9 : 3 : 3 : 1 merged into fewer classes (work it out; ratios need not be recalled)'],
    ], { colW: [360, 460], size: 18 }),
    'A table of seven crosses and their expected ratios. Aa crossed with Aa with dominance: 3 to 1. Aa crossed with aa, a test cross: 1 to 1. Codominant heterozygotes crossed: 1 to 2 to 1. AaBb crossed with AaBb, unlinked: 9 to 3 to 3 to 1. AaBb crossed with aabb, an unlinked test cross: 1 to 1 to 1 to 1. A linked test cross: two large parental classes and two small recombinant classes. Epistasis: 9 to 3 to 3 to 1 merged into fewer classes, to be worked out rather than recalled.',
    'Recognising the expected ratio helps identify the type of cross.'),
];
