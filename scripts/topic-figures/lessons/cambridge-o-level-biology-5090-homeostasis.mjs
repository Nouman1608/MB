// Cambridge O Level Biology 5090 14.1: the parts of a negative feedback loop (lesson and notes agree).
import { C, hflow, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'homeostasis';
export const figures = [{
  name: '01-feedback-parts', after: '## Negative feedback',
  svg: hflow('A negative feedback loop', 'The response goes against the change', [
    { head: 'Change', body: 'The condition moves away from the set point', fill: C.cream },
    { head: 'Receptor', body: 'Detects the change from the set point', fill: C.tealLight },
    { head: 'Control centre', body: 'Compares the value with the set point', fill: C.tealLight },
    { head: 'Effector', body: 'Carries out the corrective response', fill: C.tealLight },
    { head: 'Response', body: 'Reverses the change', fill: '#d9ead3' },
  ], { W: 1300, gap: 40, foot: ['The condition returns to the set point and the response reduces.'] }),
  alt: 'Five boxes joined by arrows from left to right. Change: the condition moves away from the set point. Receptor: detects the change from the set point. Control centre: compares the value with the set point. Effector: carries out the corrective response. Response: reverses the change. Below, a note says the condition returns to the set point and the response reduces.',
  caption: 'Negative feedback reverses a change and returns the condition to the set point.',
}];
