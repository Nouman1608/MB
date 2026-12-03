// Cambridge O Level Biology 5090 7.2: the route of water loss from a leaf (lesson and notes agree).
import { C, hflow, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'transpiration-and-translocation';
export const figures = [{
  name: '01-water-loss-route', after: '### How it happens',
  svg: hflow('How water is lost from a leaf', 'This loss of water vapour is transpiration', [
    { head: 'Xylem', body: 'Water reaches the leaf in the xylem', fill: C.cream },
    { head: 'Mesophyll cells', body: 'Water evaporates from their surfaces', fill: C.tealLight },
    { head: 'Air spaces', body: 'Inside the leaf, they fill with water vapour', fill: C.tealLight },
    { head: 'Stomata', body: 'Water vapour diffuses out through the stomata', fill: '#d9ead3' },
  ], { W: 1200, gap: 44 }),
  alt: 'Four boxes joined by arrows from left to right. Xylem: water reaches the leaf in the xylem. Mesophyll cells: water evaporates from their surfaces. Air spaces: inside the leaf, they fill with water vapour. Stomata: water vapour diffuses out through the stomata.',
  caption: 'Transpiration is the loss of water vapour from the leaves, through the stomata.',
}];
