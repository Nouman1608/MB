// AQA GCSE Biology 4.7.3: why human activity affects ecosystems. Chain taken from the notes.
import { C } from '../style.mjs';
import { stack } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-biodiversity-and-the-effect-of-human-interaction-on-ecosystems';
export const figures = [{
  name: '01-human-impact-chain', after: '## Waste management and pollution',
  svg: stack('How human activity can reduce biodiversity', 'The chain from population growth to pollution', [
    { head: 'Rapid human population growth and a higher standard of living', fill: C.tealLight },
    { head: 'More resources used and more waste produced', fill: C.tealLight },
    { head: 'More pollution', body: 'unless waste is handled properly', fill: C.cream },
    { head: 'Pollution kills plants and animals', body: 'Water: sewage, fertiliser, toxic chemicals. Air: smoke, acidic gases. Land: landfill, toxic chemicals.' },
    { head: 'Biodiversity can fall', fill: '#f3d9c8' },
  ], { boxW: 760 }),
  alt: 'A downward flow chart of five boxes. Rapid human population growth and a higher standard of living lead to more resources used and more waste produced. That leads to more pollution unless waste is handled properly. Pollution kills plants and animals, with sources listed for water, air and land. The last box says biodiversity can fall.',
  caption: 'More people and a higher standard of living mean more waste, so more pollution and possibly lower biodiversity.',
}];
