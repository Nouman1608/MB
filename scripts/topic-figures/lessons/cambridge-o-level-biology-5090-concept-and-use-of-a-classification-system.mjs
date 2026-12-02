// Cambridge O Level Biology 5090 4.1: the species test with the mule and dog examples (lesson and notes agree).
import { C, fork, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'concept-and-use-of-a-classification-system';
export const figures = [{
  name: '01-species-test', after: '## What a species is',
  svg: fork('Are they the same species?', 'A species can reproduce to produce fertile offspring',
    { head: 'The test', body: 'Can they breed, and are the offspring fertile?', fill: C.cream },
    [
      { head: 'Horse and donkey', body: 'They can breed and the offspring is a mule', fill: C.tealLight, then: { head: 'Mules are sterile', body: 'Different species', fill: '#f1d3c3' } },
      { head: 'Different breeds of dog', body: 'They can breed and the offspring are fertile', fill: C.tealLight, then: { head: 'Offspring are fertile', body: 'One species', fill: '#d9ead3' } },
    ], { W: 960, size: 18 }),
  alt: 'A box asks: can they breed, and are the offspring fertile? Two arrows lead to two examples. A horse and a donkey can breed and the offspring is a mule; mules are sterile, so they are different species. Different breeds of dog can breed and the offspring are fertile, so they are one species.',
  caption: 'Mating alone does not make two organisms the same species; the offspring must be fertile.',
}];
