// AQA GCSE Biology 4.2.3.2: transpiration in five steps (lesson and notes agree).
import { C } from '../style.mjs';
import { stack } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-plant-organ-system';
export const figures = [{
  name: '01-transpiration-steps', after: '## Transpiration as a process',
  svg: stack('Transpiration in five steps', 'Water is pulled through the plant', [
    { head: '1. Water evaporates from mesophyll cells into the air spaces of the leaf', fill: C.tealLight },
    { head: '2. Water vapour diffuses out through open stomata', fill: C.tealLight },
    { head: '3. Water moves from the xylem into the mesophyll cells', fill: C.cream },
    { head: '4. Water is pulled up the xylem from the roots', body: 'This is the transpiration stream', fill: C.cream },
    { head: '5. Root hair cells take in more water by osmosis', fill: '#d9ead3' },
  ], { boxW: 760 }),
  alt: 'A downward flow chart of five steps. One, water evaporates from mesophyll cells into the air spaces of the leaf. Two, water vapour diffuses out through open stomata. Three, water moves from the xylem into the mesophyll cells. Four, water is pulled up the xylem from the roots, which is the transpiration stream. Five, root hair cells take in more water by osmosis.',
  caption: 'Transpiration: evaporation from the leaf pulls water up the xylem, and root hair cells take in more water.',
}];
