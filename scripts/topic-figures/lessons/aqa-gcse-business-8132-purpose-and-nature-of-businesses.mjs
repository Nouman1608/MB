import { C, tx, rect, card, mk, finish, arrow, lines, wrap } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-purpose-and-nature-of-businesses';
export const figures = [];
const add = mk(figures);

// 01 Spotting the reason in a case
{
  let b = tx(220, 118, 'If the case says...', { size: 20, weight: 700, anchor: 'middle' }) + tx(700, 118, 'The reason is...', { size: 20, weight: 700, anchor: 'middle' });
  const r = [
    ['makes, builds, bakes', 'Producing goods'],
    ['repairs, teaches, cleans, advises', 'Supplying services'],
    ['buys from producers and delivers to shops', 'Distributing products'],
    ['nobody else offers it locally', 'Fulfilling a business opportunity'],
    ['profits fund a cause, free service to the community', 'Providing a good or service to benefit others'],
  ];
  r.forEach(([a, c], i) => {
    const y = 134 + i * 76;
    const wl = wrap(a, 360, 17);
    b += rect(30, y, 400, 62, C.panel, C.panelEdge) + lines(230, y + 37 - (wl.length - 1) * 11, wl, { size: 17, anchor: 'middle', italic: true }, 22);
    b += arrow(436, y + 31, 484, y + 31, { w: 3.5 });
    b += card(490, y, 380, 62, c, '', { ts: 18, align: 'middle', fill: C.tealLight, edge: C.tealDark });
  });
  add('01-spotting-the-reason',
    finish('Why was this business started?', b, 535, 'Five reasons for starting a business in the specification.', 'Look for the clue words in the case study, then name the reason.'),
    'Clue words in a case and the reason for starting a business each points to. Makes, builds, bakes: producing goods. Repairs, teaches, cleans, advises: supplying services. Buys from producers and delivers to shops: distributing products. Nobody else offers it locally: fulfilling a business opportunity. Profits fund a cause or a free service to the community: providing a good or service to benefit others.',
    'Clue words in a case study matched to the five reasons for starting a business.',
    '## Reading the reason for starting a business from a case');
}
