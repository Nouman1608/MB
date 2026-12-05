// Cambridge IGCSE Biology 0610 14.1: the reflex arc (Core).
import { C, hflow, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'coordination-and-response';
export const facts = ['receptor', 'sensory neurone', 'relay neurone', 'motor neurone', 'effector', 'muscles and glands'];
export const figures = [{
  name: '01-reflex-arc', after: '## 14.1.5 and 14.1.6 Reflex arcs and reflex actions',
  svg: hflow('The reflex arc', 'Receptor, then sensory, relay and motor neurones, then effector',
    [{ head: 'Stimulus', fill: C.tealLight },
     { head: 'Receptor', fill: C.tealLight },
     { head: 'Sensory neurone', body: 'receptor to CNS', fill: C.tealLight },
     { head: 'Relay neurone', body: 'within the CNS', fill: C.tealLight },
     { head: 'Motor neurone', body: 'CNS to effector', fill: C.tealLight },
     { head: 'Effector', body: 'muscle or gland', fill: C.tealLight },
     { head: 'Response', fill: C.tealLight }],
    { W: 1280, size: 18, gap: 34 }),
  alt: 'A row of seven boxes joined by arrows: stimulus, receptor, sensory neurone (receptor to the central nervous system), relay neurone (within the central nervous system), motor neurone (central nervous system to effector), effector (a muscle or gland), and response.',
  caption: 'A reflex arc: stimulus, receptor, sensory neurone, relay neurone, motor neurone, effector, response.',
}];
