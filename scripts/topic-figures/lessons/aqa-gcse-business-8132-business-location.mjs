import { C, tx, rect, card, mk, finish, panel, lines, wrap } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-business-location';
export const figures = [];
const add = mk(figures);

// 01 Five factors and who feels each most
{
  let b = '';
  const f = [
    ['Proximity to the market', 'Pulls hardest on face-to-face services, shops relying on footfall, makers of fresh or fragile goods'],
    ['Availability of raw materials', 'Pulls hardest on businesses using heavy, bulky or perishable inputs'],
    ['Labour', 'Pulls hardest on businesses needing many workers or specialist skills'],
    ['Competition', 'Pulls hardest on businesses whose customers like to compare, or that want to be the only local option'],
    ['Costs', 'Pulls hardest on every business, most of all those with low profit margins'],
  ];
  const pos = [[30, 100], [320, 100], [610, 100], [175, 262], [465, 262]];
  f.forEach(([t, s], i) => { b += card(pos[i][0], pos[i][1], 260, 150, t, s, { ts: 18, bs: 15, align: 'middle', fill: C.tealLight, edge: C.tealDark }); });
  b += panel(30, 430, 840, 184, C.panel, C.panelEdge) + tx(50, 464, 'Three rules of thumb', { size: 19, weight: 700 });
  const r = ['If customers come to the business, the market usually dominates.', 'If the inputs are heavier than the product, raw materials usually dominate.', 'If the product is sold online and posted, costs and labour usually dominate.'];
  r.forEach((s, i) => { b += tx(50, 500 + i * 30, `${i + 1}. ${s}`, { size: 17 }); });
  b += tx(50, 596, 'A starting point only: always check the case-study details.', { size: 15, fill: C.muted });
  add('01-five-factors',
    finish('The five location factors', b, 640, 'Weigh at least two factors against each other.', 'Add the effect: "near raw materials, so transport costs per unit fall, raising profit".'),
    'Five factor boxes: proximity to the market, availability of raw materials, labour, competition and costs, each with the kind of business it pulls hardest on. Three rules of thumb: customers come to the business so the market dominates; inputs heavier than the product so raw materials dominate; sold online and posted so costs and labour dominate.',
    'The five location factors in the specification, who feels each most, and three rules of thumb that are only a starting point.',
    '## The five factors in more depth');
}
