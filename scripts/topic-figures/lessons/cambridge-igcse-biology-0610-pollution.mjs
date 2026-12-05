// Cambridge IGCSE Biology 0610 20.3: eutrophication in six steps (Extended).
import { C, stack, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'pollution';
export const facts = ['nitrate', 'growth of producers', 'decomposition', 'aerobic respiration by decomposers', 'dissolved oxygen', 'death of organisms'];
export const figures = [{
  name: '01-eutrophication', after: '## 20.3.4 Eutrophication (Extended only)',
  svg: stack('Eutrophication in six steps', 'Extended only', [
    { head: '1. Increased availability of nitrate and other ions', fill: C.tealLight },
    { head: '2. Increased growth of producers (algae)', fill: C.tealLight },
    { head: '3. Increased decomposition after death of producers', fill: C.tealLight },
    { head: '4. Increased aerobic respiration by decomposers', fill: C.tealLight },
    { head: '5. Reduction in dissolved oxygen', fill: C.tealLight },
    { head: '6. Death of organisms requiring dissolved oxygen (fish)', fill: C.tealLight },
  ], { boxW: 700, gap: 36, size: 19 }),
  alt: 'Six boxes joined by downward arrows. One: increased availability of nitrate and other ions. Two: increased growth of producers, such as algae. Three: increased decomposition after the death of producers. Four: increased aerobic respiration by decomposers. Five: reduction in dissolved oxygen. Six: death of organisms that require dissolved oxygen, such as fish.',
  caption: 'Eutrophication: extra nitrate and other ions lead, step by step, to the death of fish and other organisms that need dissolved oxygen.',
}];
