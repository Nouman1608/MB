// Cambridge IGCSE Biology 0610 18.3: natural selection as a five-link chain.
import { C, stack, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'selection';
export const facts = ['genetic variation', 'many offspring', 'struggle for survival', 'better adapted', 'alleles'];
export const figures = [{
  name: '01-natural-selection', after: '## 18.3.1 Natural selection as a five-link chain',
  svg: stack('Natural selection in five links', 'Apply each link to the organism in the question', [
    { head: '1. Genetic variation', body: 'within the population', fill: C.tealLight },
    { head: '2. Many offspring', body: 'more are produced than can survive', fill: C.tealLight },
    { head: '3. Struggle for survival', body: 'competition for resources (food, water, space, mates); predation and disease', fill: C.tealLight },
    { head: '4. Better adapted individuals', body: 'have a greater chance of reproducing', fill: C.tealLight },
    { head: '5. They pass on their alleles', body: 'to the next generation; over many generations the allele becomes more common', fill: C.tealLight },
  ], { boxW: 700, gap: 36 }),
  alt: 'Five boxes joined by downward arrows. One: genetic variation within the population. Two: many offspring, more than can survive. Three: struggle for survival, including competition for resources such as food, water, space and mates, predation and disease. Four: better adapted individuals have a greater chance of reproducing. Five: they pass on their alleles to the next generation, and over many generations the allele becomes more common.',
  caption: 'Natural selection: variation, many offspring, struggle for survival, better adapted individuals reproduce, alleles passed on.',
}];
