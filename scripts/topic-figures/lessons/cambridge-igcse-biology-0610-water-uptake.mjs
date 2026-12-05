// Cambridge IGCSE Biology 0610 8.2: the pathway of water through a plant.
import { C, hflow, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'water-uptake';
export const facts = ['root hair cells', 'root cortex cells', 'xylem', 'mesophyll cells', 'osmosis', 'water vapour'];
export const figures = [{
  name: '01-pathway', after: '## The pathway of water (8.2.3)',
  svg: hflow('The pathway of water', 'Outside to centre in the root, up the stem, out into the leaf',
    [{ head: 'Soil water', fill: C.tealLight },
     { head: 'Root hair cells', body: 'water enters by osmosis', fill: C.tealLight },
     { head: 'Root cortex cells', body: 'cell to cell, towards the centre', fill: C.tealLight },
     { head: 'Xylem', body: 'up the root and stem', fill: C.tealLight },
     { head: 'Mesophyll cells', body: 'in the leaf', fill: C.tealLight },
     { head: 'Water vapour', body: 'evaporates and diffuses out (transpiration)', fill: C.tealLight }],
    { W: 1300, size: 18, gap: 36 }),
  alt: 'Six boxes joined by arrows. Soil water enters the root hair cells by osmosis, then passes cell to cell through the root cortex cells towards the centre, into the xylem, which carries it up the root and stem, then to the mesophyll cells in the leaf, where it evaporates and diffuses out as water vapour in transpiration.',
  caption: 'Water passes from the soil through root hair cells, root cortex cells and xylem to the mesophyll cells.',
}];
