// Cambridge O Level Biology 5090 19.1: why energy transfer is inefficient (lesson and notes agree; five separate losses).
import { C, fork, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'energy-flow';
export const figures = [{
  name: '01-energy-losses', after: '### Why energy transfer is inefficient',
  svg: fork('Why energy transfer is inefficient', 'Only about 10 per cent of the energy passes to the next trophic level',
    { head: 'Energy at one trophic level', body: 'Not all of it reaches the next level', fill: C.cream },
    [
      { head: 'Heat', body: 'Lost as heat in respiration', fill: C.tealLight },
      { head: 'Not eaten', body: 'Parts such as bones, roots and shells', fill: C.tealLight },
      { head: 'Not digested', body: 'Lost in faeces', fill: C.tealLight },
      { head: 'Excretion', body: 'Energy lost in excretion', fill: C.tealLight },
      { head: 'Decomposers', body: 'Dead organisms pass to decomposers', fill: C.tealLight },
    ], { W: 1250, size: 17, gap: 24, srcW: 520 }),
  alt: 'A box labelled energy at one trophic level has five arrows to five ways energy is lost rather than passed on: lost as heat in respiration; parts not eaten, such as bones, roots and shells; food not digested and lost in faeces; energy lost in excretion; and dead organisms passing to decomposers. Only about 10 per cent of the energy passes to the next trophic level.',
  caption: 'Five losses explain why only about 10 per cent of energy passes on.',
}];
