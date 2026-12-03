// Cambridge IGCSE Business 0264, 4.6 Location decisions: find the deciding factor first (table from the lesson; notes agree on cement works and fresh bread).
import { C } from '../style.mjs';
import { tableRows, finish } from './_cambridge-igcse-commerce-helpers.mjs';

export const slug = 'cambridge-igcse-business-0264-location-decisions';
function fig() {
  const o = [];
  const y = tableRows(o, ['Business', 'Deciding factor', 'Why'], [190, 230, 380], [
    ['Cement works', 'Raw materials', 'Limestone is heavy and much more of it goes in than cement comes out, so moving it is expensive'],
    ['Bakery making fresh bread for shops', 'Market', 'Bread goes stale quickly and must reach shops early each morning'],
    ['Steel plant', 'Raw materials, power and transport links', 'Huge quantities of heavy inputs and outputs'],
    ['Clothing shop', 'Customers and footfall', 'Sales depend on people passing and coming in'],
    ['Software support centre', 'Skilled labour and communications', 'The service travels by phone and internet, so customers can be far away'],
    ['Petrol station', 'Customers and access', 'Must be on a busy road, easy to drive into'],
  ], { y0: 110, size: 16 });
  return finish(o, y, 'Find the deciding factor first', ['Ask: what would make this business fail if it got the location wrong?', ['Usually one or two factors dominate.', { fill: C.tealDark }]]);
}
export const figures = [
  { name: '01-deciding-factor', after: '## Find the deciding factor first', svg: fig(),
    alt: 'Table of six businesses with their deciding location factor and why. Cement works: raw materials, because limestone is heavy and moving it is expensive. Bakery making fresh bread for shops: market, because bread goes stale quickly. Steel plant: raw materials, power and transport links. Clothing shop: customers and footfall. Software support centre: skilled labour and communications. Petrol station: customers and access.',
    caption: 'Usually one or two factors dominate the location decision for a given business.' },
];
