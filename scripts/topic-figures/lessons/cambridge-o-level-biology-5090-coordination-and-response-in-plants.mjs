// Cambridge O Level Biology 5090 15.x: how auxin bends a shoot (lesson and notes agree).
import { C, cols, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'coordination-and-response-in-plants';
export const figures = [{
  name: '01-shoot-bending', after: '### How gravitropism works in a shoot',
  svg: cols('How auxin bends a shoot', 'Unequal auxin, unequal elongation, bending', [
    { head: 'Light from one side', fill: C.cream, steps: [
      { body: 'Auxin collects on the shaded side of the shoot' },
      { body: 'Cells on the shaded side elongate more' },
      { body: 'The shoot bends towards the light', fill: '#d9ead3' },
    ] },
    { head: 'Shoot on its side', fill: C.cream, steps: [
      { body: 'Auxin collects on the lower side of the shoot' },
      { body: 'Cells on the lower side elongate more' },
      { body: 'The shoot bends upwards', fill: '#d9ead3' },
    ] },
  ], { W: 1000, size: 18 }),
  alt: 'Two columns of boxes joined by downward arrows. Light from one side: auxin collects on the shaded side of the shoot; cells on the shaded side elongate more; the shoot bends towards the light. Shoot on its side: auxin collects on the lower side of the shoot; cells on the lower side elongate more; the shoot bends upwards.',
  caption: 'In both cases the side with more auxin elongates more, so the shoot bends.',
}];
