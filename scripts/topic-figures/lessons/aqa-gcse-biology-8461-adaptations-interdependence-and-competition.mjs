// AQA GCSE Biology 4.7.1: levels of organisation in ecology. Definitions from the notes' key terms.
import { C } from '../style.mjs';
import { hflow } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-adaptations-interdependence-and-competition';
export const figures = [{
  name: '01-levels-of-organisation', after: '## Levels of organisation',
  svg: hflow('Levels of organisation in ecology', 'Each level contains the one before it', [
    { head: 'Individual', body: 'One organism', fill: C.tealLight },
    { head: 'Population', body: 'All the organisms of one species living in a habitat', fill: C.tealLight },
    { head: 'Community', body: 'All the populations of different species living in a habitat', fill: C.tealLight },
    { head: 'Ecosystem', body: 'A community interacting with the abiotic (non-living) parts of its environment', fill: C.cream },
  ], { W: 1000, foot: [{ head: 'Habitat', body: 'The place where an organism lives.' }] }),
  alt: 'Four boxes joined by arrows from left to right: individual, population, community and ecosystem. A population is all the organisms of one species in a habitat, a community is all the populations of different species in a habitat, and an ecosystem is a community interacting with the non-living parts of its environment. A note below defines a habitat as the place where an organism lives.',
  caption: 'From one organism to a whole ecosystem: each level contains the one before it.',
}];
