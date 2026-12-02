// Cambridge O Level Biology 5090 10.3: word equations for humans and yeast (lesson and notes agree).
import { C, eqrows, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'anaerobic-respiration';
export const figures = [{
  name: '01-word-equations', after: '## The word equations',
  svg: eqrows('Anaerobic respiration: word equations', 'No oxygen on the left and no water in the products', [
    { label: 'Humans', fill: C.teal, steps: [{ head: 'Glucose', fill: C.cream }, { head: 'Lactic acid', fill: '#d9ead3', arrow: 'energy released' }] },
    { label: 'Yeast', fill: C.teal, steps: [{ head: 'Glucose', fill: C.cream }, { head: 'Ethanol + carbon dioxide', fill: '#d9ead3', arrow: 'energy released' }] },
  ], { W: 1000, gap: 150 }),
  alt: 'Two word equations, each with an arrow from left to right labelled energy released. In humans, glucose is broken down to lactic acid. In yeast, glucose is broken down to ethanol and carbon dioxide. There is no oxygen on the left and no water in the products of either.',
  caption: 'Anaerobic respiration in humans and in yeast.',
}];
