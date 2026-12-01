import { C, mapRows } from './_o-level-business-7115-helpers.mjs';
export const slug = 'cambridge-o-level-business-7115-location-decisions';
export const figures = [{
  name: '01-manufacturing-location',
  svg: mapRows('Manufacturing: which factor dominates?', 'If the business…', 'Locate…', [
    ['Has inputs much heavier or bulkier than the output', 'near raw materials'],
    ['Has output that is bulky, heavy or fragile', 'near the market'],
    ['Needs scarce skills', 'where skilled labour is'],
    ['Uses huge amounts of energy or water', 'where utilities are reliable'],
    ['Makes a low-value, high-volume product', 'where land and wage costs are low (they carry most weight)'],
  ], { foot: 'Ask what is expensive to move or hard to find.' }),
  alt: 'A manufacturer with inputs much heavier or bulkier than its output locates near raw materials. With bulky, heavy or fragile output it locates near the market. Needing scarce skills means locating where skilled labour is. Using huge amounts of energy or water means where utilities are reliable. A low-value, high-volume product gives most weight to land and wage costs.',
  caption: 'For a manufacturer, ask what is expensive to move or hard to find.',
  after: '## Manufacturing businesses: what drives the choice',
}];
