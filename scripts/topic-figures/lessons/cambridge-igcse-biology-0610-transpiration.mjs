// Cambridge IGCSE Biology 0610 8.3: how water leaves the leaf (Core).
import { C, hflow, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'transpiration';
export const facts = ['evaporates', 'mesophyll', 'air spaces', 'stomata', 'water vapour', 'temperature', 'wind speed'];
export const figures = [{
  name: '01-water-loss', after: '## Why water leaves the leaf (Core)',
  svg: hflow('How water leaves the leaf', 'Transpiration is the loss of water vapour from leaves',
    [{ head: 'Mesophyll cells', body: 'Water evaporates from their surfaces', fill: C.tealLight },
     { head: 'Air spaces', body: 'Water vapour moves into them', fill: C.tealLight },
     { head: 'Stomata', body: 'Water vapour diffuses out through them', fill: C.tealLight }],
    { W: 1000, size: 19, gap: 60, foot: ['Transpiration is faster at a higher temperature and at a higher wind speed.'] }),
  alt: 'Three boxes joined by arrows. Water evaporates from the surfaces of mesophyll cells into the air spaces, then diffuses out through the stomata as water vapour. Transpiration is faster at a higher temperature and at a higher wind speed.',
  caption: 'Water evaporates from mesophyll cells into air spaces and diffuses out through the stomata as water vapour.',
}];
