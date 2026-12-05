// Cambridge IGCSE Biology 0610 16.1: clues that identify asexual reproduction.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'asexual-reproduction';
export const facts = ['potato tuber', 'strawberry runner', 'bryophyllum', 'bread mould', 'binary fission', 'cuttings'];
export const figures = [{
  name: '01-examples', after: '### Examples you may be shown',
  svg: grid('Recognising asexual reproduction', 'Look for the clue, not the name of the organism',
    ['Look for', 'Example'],
    [['One cell splitting into two', 'Bacteria'],
     ['A bud growing from the parent and separating', 'Yeast, Hydra'],
     ['A swollen underground stem growing new shoots', 'Potato tuber'],
     ['A side stem along the ground with plantlets that root', 'Strawberry runner'],
     ['New bulbs beside an old one', 'Onion, daffodil'],
     ['Plantlets on leaf edges', 'Bryophyllum'],
     ['A body breaking into parts that each regrow', 'Some sea anemones'],
     ['A piece of stem rooting (artificial)', 'Cuttings'],
     ['Spores formed without fusion of gametes', 'Bread mould']],
    [600, 300], { W: 960, size: 19, firstBold: false }),
  alt: 'A table of clues and examples of asexual reproduction. One cell splitting into two: bacteria. A bud growing from the parent and separating: yeast and Hydra. A swollen underground stem growing new shoots: potato tuber. A side stem along the ground with plantlets that root: strawberry runner. New bulbs beside an old one: onion and daffodil. Plantlets on leaf edges: Bryophyllum. A body breaking into parts that each regrow: some sea anemones. A piece of stem rooting, which is artificial: cuttings. Spores formed without fusion of gametes: bread mould.',
  caption: 'Asexual reproduction makes genetically identical offspring from one parent; identify it from the clue.',
}];
