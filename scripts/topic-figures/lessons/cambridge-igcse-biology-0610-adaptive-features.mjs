// Cambridge IGCSE Biology 0610 18.2: xerophyte features and how each reduces water loss (Extended).
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'adaptive-features';
export const facts = ['thick waxy cuticle', 'sunken stomata', 'rolled leaves', 'fewer stomata', 'deep roots', 'fleshy'];
export const figures = [{
  name: '01-xerophytes', after: '## 18.2.3 Xerophytes (Extended only)',
  svg: grid('Xerophyte adaptive features', 'Extended only: the problem is losing water faster than it is absorbed',
    ['Feature', 'How it helps'],
    [['Thick waxy cuticle', 'Less evaporation from the surface'],
     ['Sunken stomata', 'Traps humid air, so the water vapour gradient is smaller and less diffuses out'],
     ['Hairs', 'Trap moist air and reduce air movement'],
     ['Rolled leaves', 'Humid air inside; less surface exposed to wind'],
     ['Spines or small leaves', 'Small surface area for water loss'],
     ['Fewer stomata', 'Fewer pores for water vapour'],
     ['Fleshy stems or leaves', 'Store water'],
     ['Deep roots; shallow widespread roots', 'Deep roots reach deep water; shallow widespread roots absorb rain quickly']],
    [300, 580], { W: 960, size: 19 }),
  alt: 'A two-column table of xerophyte features and how each helps. A thick waxy cuticle gives less evaporation. Sunken stomata trap humid air so the water vapour gradient is smaller. Hairs trap moist air and reduce air movement. Rolled leaves keep humid air inside and expose less surface to wind. Spines or small leaves give a small surface area. Fewer stomata means fewer pores. Fleshy stems or leaves store water. Deep roots reach deep water and shallow widespread roots absorb rain quickly.',
  caption: 'Xerophytes reduce water loss or store water, so that they do not lose water faster than they absorb it.',
}];
