// AQA GCSE Biology 4.6.3: natural selection in five links (notes).
import { C } from '../style.mjs';
import { stack } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-the-development-of-understanding-of-genetics-and-evolution';
export const figures = [{
  name: '01-natural-selection-links', after: "## Darwin's theory as a chain of reasoning",
  svg: stack('Natural selection in five links', 'Every answer needs the middle three links', [
    { head: '1. Variation', body: 'Some of it comes from mutation', fill: C.tealLight },
    { head: '2. Selection pressure', body: 'For example a predator, disease or climate', fill: C.tealLight },
    { head: '3. The best-suited individuals survive and breed', fill: C.cream },
    { head: '4. Their alleles are passed on', fill: C.cream },
    { head: '5. Over many generations the allele becomes more common', fill: '#d9ead3' },
  ], { boxW: 720 }),
  alt: 'A downward flow chart of five links. One, variation, some of which comes from mutation. Two, a selection pressure such as a predator, disease or climate. Three, the best-suited individuals survive and breed. Four, their alleles are passed on. Five, over many generations the allele becomes more common.',
  caption: 'Natural selection: variation and a selection pressure lead, over many generations, to a more common allele.',
}];
