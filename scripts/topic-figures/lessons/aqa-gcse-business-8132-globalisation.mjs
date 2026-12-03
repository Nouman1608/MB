import { C, tx, card, mk, finish, panel } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-globalisation';
export const figures = [];
const add = mk(figures);

// 01 Exchange rate effects
{
  let b = '';
  b += tx(400, 128, 'Exporter', { size: 21, weight: 700, anchor: 'middle' }) + tx(720, 128, 'Importer', { size: 21, weight: 700, anchor: 'middle' });
  b += card(30, 150, 200, 150, 'Pound strengthens', 'Strong pound', { ts: 20, bs: 16, align: 'middle', fill: C.cream, edge: C.olive });
  b += card(30, 320, 200, 150, 'Pound weakens', 'Weak pound', { ts: 20, bs: 16, align: 'middle', fill: C.cream, edge: C.olive });
  b += card(250, 150, 300, 150, 'Products dearer abroad', 'Sales may fall, or the price is cut and profit per item falls', { ts: 19, bs: 16, align: 'middle', fill: '#f6e6da', edge: C.rust });
  b += card(570, 150, 300, 150, 'Imports cheaper', 'Costs fall; profit per item may rise', { ts: 19, bs: 16, align: 'middle', fill: C.tealLight, edge: C.tealDark });
  b += card(250, 320, 300, 150, 'Products cheaper abroad', 'Sales may rise', { ts: 19, bs: 16, align: 'middle', fill: C.tealLight, edge: C.tealDark });
  b += card(570, 320, 300, 150, 'Imports dearer', 'Costs rise; profit per item may fall', { ts: 19, bs: 16, align: 'middle', fill: '#f6e6da', edge: C.rust });
  add('01-exchange-rates',
    finish('How exchange rates affect exporters and importers', b, 495, 'Memory aid: SPICED.', 'Strong Pound, Imports Cheaper, Exports Dearer. A business that both imports and exports is partly protected.'),
    'A grid. When the pound strengthens, exporters find their products dearer abroad so sales may fall, or the price is cut and profit per item falls, while importers find imports cheaper so costs fall and profit per item may rise. When the pound weakens, exporters find products cheaper abroad so sales may rise, while importers find imports dearer so costs rise and profit per item may fall.',
    'The effect of a stronger or weaker pound on a UK exporter and a UK importer, with the SPICED memory aid.',
    '## Exchange rates');
}
