// Cambridge O Level Biology 5090 10.1: respiration is not breathing (lesson and notes agree).
import { C, fork, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'respiration';
export const figures = [{
  name: '01-not-breathing', after: '### Respiration is not breathing',
  svg: fork('Respiration is not breathing', 'Two different things that are often confused',
    { head: 'Do not confuse', body: 'The two words do not mean the same thing', fill: C.cream },
    [
      { head: 'Respiration', fill: C.tealLight, body: ['Chemical reactions', 'In the cells', 'Releases energy from glucose'] },
      { head: 'Breathing', fill: C.tealLight, body: ['Movement of air into and out of the lungs', 'In the lungs and chest', 'Brings in oxygen and removes carbon dioxide'] },
    ], { W: 960, size: 18 }),
  alt: 'A box says do not confuse, the two words do not mean the same thing. Two arrows lead to two boxes. Respiration: chemical reactions, in the cells, that release energy from glucose. Breathing: movement of air into and out of the lungs, in the lungs and chest, which brings in oxygen and removes carbon dioxide.',
  caption: 'Respiration happens in cells; breathing is the movement of air in the lungs.',
}];
