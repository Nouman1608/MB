// Cambridge O Level Biology 5090 7.1: the pathway of water (lesson and notes agree).
import { C, hflow, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'uptake-and-transport-of-water-and-ions';
export const figures = [{
  name: '01-water-pathway', after: '## The pathway of water through the plant',
  svg: hflow('The pathway of water through a plant', 'Root hair, cortex, xylem, mesophyll', [
    { head: 'Root hair cell', body: 'Water enters from the soil by osmosis', fill: C.cream },
    { head: 'Root cortex cells', body: 'Water moves from cell to cell across the cortex', fill: C.tealLight },
    { head: 'Xylem', body: 'Water travels up through the stem to the leaf', fill: C.tealLight },
    { head: 'Mesophyll cells', body: 'Water leaves the xylem and enters these cells', fill: C.tealLight },
  ], { W: 1200, gap: 44, foot: ['Some water evaporates from the mesophyll cell surfaces and escapes through the stomata (transpiration).'] }),
  alt: 'Four boxes joined by arrows from left to right. Root hair cell: water enters from the soil by osmosis. Root cortex cells: water moves from cell to cell across the cortex. Xylem: water travels up through the stem to the leaf. Mesophyll cells: water leaves the xylem and enters these cells. A note below says some water evaporates from the mesophyll cell surfaces and escapes through the stomata, which is transpiration.',
  caption: 'Water passes from the soil through the root hair, cortex, xylem and mesophyll.',
}];
