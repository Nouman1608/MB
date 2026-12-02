// Cambridge O Level Biology 5090 15.1: the reflex arc (lesson and notes agree).
import { C, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
import { snake } from '../cambridge-o-level-biology-layout.mjs';
export const slug = SLUG + 'mammalian-nervous-system';
export const figures = [{
  name: '01-reflex-arc', after: '## The reflex arc',
  svg: snake('The reflex arc', 'A rapid and automatic response to a stimulus', [
    { head: 'Stimulus', body: 'A change that is detected', fill: C.cream },
    { head: 'Receptor', body: 'Detects the stimulus', fill: C.tealLight },
    { head: 'Sensory neurone', body: 'Carries the impulse to the CNS', fill: C.tealLight },
    { head: 'Relay neurone', body: 'Passes the impulse across the CNS', fill: C.tealLight },
    { head: 'Motor neurone', body: 'Carries the impulse away from the CNS', fill: C.tealLight },
    { head: 'Effector', body: 'A muscle or a gland', fill: C.tealLight },
    { head: 'Response', body: 'For example, a muscle contracts', fill: '#d9ead3' },
  ], 4, { W: 1200 }),
  alt: 'Seven boxes in two rows joined by arrows in order. Stimulus, then receptor which detects the stimulus, then sensory neurone which carries the impulse to the CNS, then relay neurone which passes the impulse across the CNS. Second row: motor neurone which carries the impulse away from the CNS, then effector which is a muscle or a gland, then response, for example a muscle contracts.',
  caption: 'The impulse follows the same sequence in every reflex arc.',
}];
