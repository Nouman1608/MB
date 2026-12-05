// Cambridge IGCSE Biology 0610 15.x: direction of growth of shoots and roots in response to light and gravity (Core).
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'tropic-responses';
export const facts = ['phototropism', 'gravitropism', 'shoot', 'root'];
export const figures = [{
  name: '01-four-responses', after: '### The four responses to learn',
  svg: grid('Shoots and roots: the four responses', 'Growth towards or away from the stimulus',
    ['', 'Light from one side', 'Gravity'],
    [['Shoot', 'Grows towards it', 'Grows away from it (up)'],
     ['Root', 'Grows away from it', 'Grows towards it (down)']],
    [200, 350, 350], { W: 960, size: 22 }),
  alt: 'A table of the four tropic responses. A shoot grows towards light from one side and away from gravity, which is up. A root grows away from light from one side and towards gravity, which is down.',
  caption: 'Shoots grow towards light and up, away from gravity; roots grow away from light and down, towards gravity.',
}];
