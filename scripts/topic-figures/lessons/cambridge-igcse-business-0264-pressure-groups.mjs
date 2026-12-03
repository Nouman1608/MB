// Cambridge IGCSE Business 0264, 6.5 Pressure groups: the three levers (lesson and notes agree).
import { C } from '../style.mjs';
import { gridCards, finish } from './_cambridge-igcse-commerce-helpers.mjs';

export const slug = 'cambridge-igcse-business-0264-pressure-groups';
function fig() {
  const o = [];
  const y = gridCards(o, [
    { head: '1 Sales', bullets: false, lines: [
      ['Boycotts; asking customers to switch to rivals', C.ink], ['Effect: lower revenue and profit', C.rust]] },
    { head: '2 Reputation', bullets: false, lines: [
      ['News stories, social media, petitions, peaceful protests', C.ink], ['Effect: damaged brand; customers, staff and investors put off', C.rust]] },
    { head: '3 The law', bullets: false, lines: [
      ['Lobbying government for new laws or rules', C.ink], ['Effect: every firm in the industry must change', C.rust]] },
  ], { y0: 110, cols: 1, size: 18 });
  return finish(o, y, 'How pressure groups influence business', ['A pressure group has no legal power over a business.', ['It can only influence; groups may also meet managers directly.', { fill: C.tealDark }]]);
}
export const figures = [
  { name: '01-three-levers', after: '## How they influence decisions', svg: fig(),
    alt: 'Three levers pressure groups use. Sales: boycotts and asking customers to switch to rivals, giving lower revenue and profit. Reputation: news stories, social media, petitions and peaceful protests, damaging the brand. The law: lobbying government for new laws or rules, so every firm in the industry must change.',
    caption: 'Pressure groups have no legal power; they work on sales, reputation and the law.' },
];
