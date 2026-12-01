// Figure for Cambridge IGCSE Commerce 0715, Warehousing (4.2): the four types of warehouse.
import { C, gridCards, finish } from './_cambridge-igcse-commerce-helpers.mjs';
export const slug = 'cambridge-igcse-commerce-0715-warehousing';
function types() {
  const o = [];
  const y = gridCards(o, [
    { head: 'Bonded warehouse', lines: ['Under customs control; import duty is delayed until goods are released', ['Goods: wine, spirits, tobacco, electronics', C.tealDark]] },
    { head: 'Cold storage', lines: ['Kept at low temperature', ['Goods: meat, fish, dairy, fruit, medicines', C.olive]] },
    { head: 'Cash and carry', lines: ['Self service; trade customers pay at once and collect', ['Goods: groceries, drinks, catering goods', C.blue]] },
    { head: 'Regional distribution centre', lines: ['Receives bulk loads and sends mixed loads to shops in a region', ['Goods: supermarket stock', C.rust]] },
  ], { bullets: false });
  return finish(o, y, 'The four types of warehouse', ['A bonded warehouse delays import duty; it does not remove it.', ['A regional distribution centre serves a region, so each shop gets fewer deliveries.', { fill: C.tealDark }]]);
}
export const figures = [
  { name: '01-warehouse-types', after: '## What types of warehouse does the syllabus list?', svg: types(),
    alt: 'Four cards for the types of warehouse. Bonded: under customs control, import duty delayed until release, for wine, spirits, tobacco and electronics. Cold storage: kept at low temperature, for meat, fish, dairy, fruit and medicines. Cash and carry: self service, trade customers pay at once and collect, for groceries, drinks and catering goods. Regional distribution centre: receives bulk loads and sends mixed loads to shops in a region, for supermarket stock.',
    caption: 'Each type of warehouse has a key feature and typical goods.' },
];
