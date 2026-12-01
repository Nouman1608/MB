// Figure for Cambridge IGCSE Commerce 0715, Transport (4.1): types and methods of transport.
import { C, tableRows, finish } from './_cambridge-igcse-commerce-helpers.mjs';
export const slug = 'cambridge-igcse-commerce-0715-transport';
function methods() {
  const o = [];
  const y = tableRows(o, ['Type', 'Methods', 'Best for'], [130, 290, 380], [
    ['Road', 'Delivery vans, trucks, couriers', 'Short and medium distances; door to door; small loads'],
    ['Rail', 'Freight trains', 'Heavy, bulky goods over long land distances'],
    ['Air', 'Freight planes', 'Urgent, valuable or perishable goods over long distances'],
    ['Sea', 'Ferry, tanker, container ship, cargo liner', 'Very large loads, overseas trade, low cost per tonne'],
    ['Pipeline', 'Fixed pipes', 'Liquids and gases (oil, gas, water)'],
  ], { x0: 50 });
  return finish(o, y, 'Types and methods of transport', ['Pick the one or two factors that matter most, then name the method.', ['Fresh fish overseas: nature of goods and urgency lead, so air freight.', { fill: C.tealDark }]]);
}
export const figures = [
  { name: '01-transport-methods', after: '## What types and methods of transport does the syllabus list?', svg: methods(),
    alt: 'Table of five transport types. Road: delivery vans, trucks and couriers, best for short and medium distances, door to door and small loads. Rail: freight trains, best for heavy bulky goods over long land distances. Air: freight planes, best for urgent, valuable or perishable goods over long distances. Sea: ferry, tanker, container ship and cargo liner, best for very large loads, overseas trade and low cost per tonne. Pipeline: fixed pipes for liquids and gases.',
    caption: 'Each type of transport has named methods and goods it suits best.' },
];
