// Figure for Cambridge IGCSE Accounting 0452, 5.4 Manufacturing accounts: the chain of formulas (from the revision notes).
import { Fig, steps } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-manufacturing-accounts';

function fig() {
  const f = new Fig('The chain of manufacturing formulas');
  f.add(steps(20, f.y, 860, [
    { label: 'Raw materials consumed', text: 'opening raw materials + purchases + carriage inwards - purchases returns - closing raw materials. Example: 3,500 + 27,200 + 400 - 600 - 4,100', val: '26,400' },
    { label: 'Prime cost', text: 'raw materials consumed + direct labour' },
    { label: 'Total production cost', text: 'prime cost + factory overheads' },
    { label: 'Factory cost of production', text: 'total production cost + opening WIP - closing WIP' },
    { label: 'Cost of sales', text: 'opening finished goods + factory cost of production (+ purchases of finished goods, if any) - closing finished goods', fill: C.cream, edge: C.olive },
  ], { size: 16 }), 14);
  return f.out(10);
}

export const figures = [
  { name: '01-formula-chain', after: '## Direct or indirect?', svg: fig(),
    alt: 'The chain of manufacturing formulas. Raw materials consumed equals opening raw materials plus purchases plus carriage inwards minus purchases returns minus closing raw materials; for example 3,500 plus 27,200 plus 400 minus 600 minus 4,100 gives 26,400. Prime cost equals raw materials consumed plus direct labour. Total production cost equals prime cost plus factory overheads. Factory cost of production equals total production cost plus opening work in progress minus closing work in progress. Cost of sales equals opening finished goods plus factory cost of production, plus purchases of finished goods if any, minus closing finished goods.',
    caption: 'Each line of the manufacturing account builds on the one before, ending with cost of sales.' },
];
