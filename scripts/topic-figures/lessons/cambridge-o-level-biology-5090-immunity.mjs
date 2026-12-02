// Cambridge O Level Biology 5090 12.3: the three vaccination steps (lesson and notes agree).
import { C, stack, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'immunity';
export const figures = [{
  name: '01-vaccination', after: '## Vaccination',
  svg: stack('How vaccination gives immunity', 'Given before infection, so memory cells are ready', [
    { head: '1. Vaccine given', body: 'Weakened pathogens, or their antigens, are given', fill: C.cream },
    { head: '2. Immune response', body: 'The antigens stimulate lymphocytes, which produce antibodies', fill: C.tealLight },
    { head: '3. Memory cells', body: 'Memory cells are produced, giving long-term immunity', fill: C.tealLight },
    { head: 'Later infection', body: 'The memory cells make antibodies quickly, so the person does not become ill', fill: '#d9ead3' },
  ], { boxW: 720, gap: 38 }),
  alt: 'Four boxes joined by downward arrows. One: weakened pathogens, or their antigens, are given. Two: the antigens stimulate lymphocytes, which produce antibodies. Three: memory cells are produced, giving long-term immunity. Later infection: the memory cells make antibodies quickly, so the person does not become ill.',
  caption: 'Vaccination produces memory cells that give long-term immunity.',
}];
