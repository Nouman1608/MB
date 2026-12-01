// AQA GCSE Biology 4.6.2.3: selective breeding steps and risk (notes).
import { C } from '../style.mjs';
import { hflow } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-variation-and-evolution';
export const figures = [{
  name: '01-selective-breeding', after: '## 4.6.2.3 Selective breeding',
  svg: hflow('Selective breeding', 'Repeated over many generations', [
    { head: '1. Choose parents', body: 'with the desired characteristic', fill: C.tealLight },
    { head: '2. Breed them', fill: C.tealLight },
    { head: '3. Choose offspring', body: 'with the desired characteristic', fill: C.cream },
    { head: '4. Breed them', body: 'then repeat', fill: C.cream },
  ], { W: 1000, foot: [{ head: 'Until', body: 'all the offspring show the desired characteristic.' }, { head: 'Risk', body: 'Inbreeding: prone to disease or inherited defects, and less variation.' }] }),
  alt: 'Four boxes joined by arrows from left to right: choose parents with the desired characteristic, breed them, choose offspring with the desired characteristic, breed them then repeat. A note says this continues until all the offspring show the characteristic. A second note gives the risk: inbreeding leaves them prone to disease or inherited defects and gives less variation.',
  caption: 'Selective breeding: choose, breed, choose, breed, repeated over many generations.',
}];
