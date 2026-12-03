// AQA GCSE Biology 4.3.1: how vaccination works (five-step chain from the notes).
import { C } from '../style.mjs';
import { stack } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-communicable-diseases';
export const figures = [{
  name: '01-vaccination-chain', after: '## Vaccination and protecting a population',
  svg: stack('How vaccination protects you', 'Five steps from injection to protection', [
    { head: '1. Dead or inactive pathogen is injected', fill: C.tealLight },
    { head: '2. White blood cells are stimulated to make the correct antibodies', fill: C.tealLight },
    { head: '3. The same pathogen enters the body later', fill: C.cream },
    { head: '4. White blood cells respond quickly with the correct antibodies' },
    { head: '5. The pathogen is destroyed before illness develops', fill: '#d9ead3' },
  ], { boxW: 700 }),
  alt: 'A downward flow chart of five steps. One, a dead or inactive pathogen is injected. Two, white blood cells are stimulated to make the correct antibodies. Three, the same pathogen enters the body later. Four, white blood cells respond quickly with the correct antibodies. Five, the pathogen is destroyed before illness develops.',
  caption: 'Vaccination: the first exposure uses a dead or inactive pathogen, so a later infection is met with a fast response.',
}];
