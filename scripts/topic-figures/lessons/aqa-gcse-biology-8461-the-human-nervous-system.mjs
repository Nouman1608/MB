// AQA GCSE Biology 4.5.2.1: the reflex pathway (notes and lesson agree).
import { C } from '../style.mjs';
import { stack } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-the-human-nervous-system';
export const figures = [{
  name: '01-reflex-pathway', after: '## 4.5.2.1 Structure and function',
  svg: stack('The nervous pathway', 'From stimulus to response', [
    { head: 'Stimulus', fill: C.cream },
    { head: 'Receptor', fill: C.tealLight },
    { head: 'Sensory neurone', fill: C.tealLight },
    { head: 'CNS', body: 'Relay neurone', fill: C.tealLight },
    { head: 'Motor neurone', fill: C.tealLight },
    { head: 'Effector', body: 'Muscles contract or glands secrete hormones', fill: C.tealLight },
    { head: 'Response', fill: '#d9ead3' },
  ], { boxW: 560, gap: 34 }),
  alt: 'A downward flow chart of seven boxes: stimulus, receptor, sensory neurone, CNS with a relay neurone, motor neurone, effector, and response. The effector is a muscle that contracts or a gland that secretes hormones.',
  caption: 'The nervous pathway: stimulus, receptor, sensory neurone, CNS, motor neurone, effector, response.',
}];
