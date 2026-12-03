import { C, svg } from '../style.mjs';
import { tx, rect, pill } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'oxfordaqa-a-level-business-9625-9725-sources-of-finance-9725';
export const figures = [];

{
  let b = '';
  b += rect(30, 110, 350, 340, { fill: C.panel, edge: C.tealDark });
  b += tx(205, 148, 'Internal (4)', { size: 24, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += tx(205, 174, 'raised from within the business', { size: 16, anchor: 'middle', fill: C.muted });
  ['Retained profits', 'Sale of assets', 'Sale and leaseback', 'Working capital'].forEach((s, i) =>
    (b += pill(60, 196 + i * 60, 290, 48, s, { fill: C.tealLight, edge: C.tealDark, size: 19 })));
  b += rect(410, 110, 460, 340, { fill: C.panel, edge: C.olive });
  b += tx(640, 148, 'External (7)', { size: 24, weight: 700, anchor: 'middle', fill: C.olive });
  b += tx(640, 174, 'raised from outside the business', { size: 16, anchor: 'middle', fill: C.muted });
  ['Trade credit', 'Share capital', 'Overdraft', 'Loans'].forEach((s, i) =>
    (b += pill(428, 196 + i * 60, 205, 48, s, { fill: C.cream, edge: C.olive, size: 19 })));
  ['Business angels', 'Private equity', 'Crowd funding'].forEach((s, i) =>
    (b += pill(647, 196 + i * 60, 205, 48, s, { fill: C.cream, edge: C.olive, size: 19 })));
  b += rect(30, 475, 840, 64, { fill: C.mustard, edge: C.ink });
  b += tx(450, 514, 'Match the term of the finance to the life of the need.', { size: 21, weight: 700, anchor: 'middle' });
  figures.push({
    name: '01-sources-map',
    svg: svg(900, 570, 'The sources of finance in the specification', b),
    alt: 'Two panels. Internal sources, four of them: retained profits, sale of assets, sale and leaseback, and working capital. External sources, seven of them: trade credit, share capital, overdraft, loans, business angels, private equity and crowd funding. A banner says to match the term of the finance to the life of the need.',
    caption: 'The four internal and seven external sources of finance named in the specification.',
    after: '## What the specification asks for',
  });
}
