// Cambridge O Level Biology 5090 5.1: enzyme action in six steps (lesson and notes agree).
import { C, stack, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'enzyme-action';
export const figures = [{
  name: '01-six-steps', after: '## Enzyme action step by step',
  svg: stack('Enzyme action in six steps', 'The enzyme is unchanged at the end', [
    { head: '1. Collision', body: 'Enzyme and substrate molecules collide', fill: C.cream },
    { head: '2. Substrate enters', body: 'The substrate enters the active site, which has a complementary shape', fill: C.tealLight },
    { head: '3. Complex forms', body: 'An enzyme-substrate complex forms', fill: C.tealLight },
    { head: '4. Reaction', body: 'The reaction takes place in the active site', fill: C.tealLight },
    { head: '5. Products leave', body: 'The product or products are released', fill: C.tealLight },
    { head: '6. Enzyme unchanged', body: 'The active site is free to bind another substrate molecule', fill: '#d9ead3' },
  ], { boxW: 720, gap: 32 }),
  alt: 'Six boxes joined by downward arrows. One: enzyme and substrate molecules collide. Two: the substrate enters the active site, which has a complementary shape. Three: an enzyme-substrate complex forms. Four: the reaction takes place in the active site. Five: the product or products are released. Six: the enzyme is unchanged and its active site is free to bind another substrate molecule.',
  caption: 'The same enzyme molecule can be used again and again.',
}];
