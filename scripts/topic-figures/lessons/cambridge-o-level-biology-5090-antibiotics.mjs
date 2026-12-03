// Cambridge O Level Biology 5090 12.2: how antibiotic resistance develops (lesson and notes agree).
import { C, stack, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'antibiotics';
export const figures = [{
  name: '01-resistance', after: '### How resistance develops',
  svg: stack('How antibiotic resistance develops', 'Mutation followed by selection', [
    { head: '1. Mutation', body: 'By chance, a mutation makes a bacterium resistant', fill: C.cream },
    { head: '2. Antibiotic used', body: 'It kills the non-resistant bacteria', fill: C.tealLight },
    { head: '3. Survival', body: 'The resistant bacterium survives and reproduces, with little competition', fill: C.tealLight },
    { head: '4. Inheritance', body: 'Its offspring inherit the resistance gene', fill: C.tealLight },
    { head: '5. Resistant population', body: 'The population grows and the antibiotic no longer works', fill: '#f1d3c3' },
  ], { boxW: 700, gap: 36 }),
  alt: 'Five boxes joined by downward arrows. One: by chance, a mutation makes a bacterium resistant. Two: the antibiotic kills the non-resistant bacteria. Three: the resistant bacterium survives and reproduces, with little competition. Four: its offspring inherit the resistance gene. Five: the resistant population grows and the antibiotic no longer works.',
  caption: 'Resistance arises by mutation and spreads by selection.',
}];
