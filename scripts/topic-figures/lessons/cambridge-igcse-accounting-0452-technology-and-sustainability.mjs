// Figure for Cambridge IGCSE Accounting 0452, 7.3 Technology and sustainability: the four storage types and the printing saving (from the revision notes).
import { Fig, grid, box } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-technology-and-sustainability';

function fig() {
  const f = new Fig('Four ways to store accounting data');
  f.add(grid(20, f.y, [{ w: 140, bold: true }, { w: 180 }, { w: 180 }, { w: 180 }, { w: 180 }], [
    ['', 'Manual', 'Devices', 'Cloud', 'Other digital services'],
    ['Key advantage', 'No power or internet needed; cannot be hacked online', 'Fast; business controls the data; no continuing fee', 'Access anywhere; off-site safety; provider backs up', 'Records created automatically'],
    ['Key disadvantage', 'Slow; uses paper and space; easily destroyed', 'Lost, stolen or fails; e-waste', 'Needs internet; continuing fee; depends on provider', 'Data scattered; may be kept for a limited time'],
  ], { size: 15 }), 20);
  f.add(box(20, f.y, 860, 'Sustainable storage: a printing example', [
    'A business prints 3 copies of 60 invoices a week for 50 weeks: 3 × 60 × 50 = 9,000 sheets.',
    'Printing 1 copy and emailing the rest: 1 × 60 × 50 = 3,000 sheets.',
    ['A saving of 6,000 sheets (two-thirds).', { weight: 700 }],
  ], { fill: '#dce9e7', edge: C.tealDark }), 0);
  return f.out(16);
}

export const figures = [
  { name: '01-storage-types', after: '## 5. The four types of storage system', svg: fig(),
    alt: 'Table comparing four storage types. Manual: no power or internet needed and cannot be hacked online; but slow, uses paper and space, and is easily destroyed. Devices: fast, the business controls the data and there is no continuing fee; but they can be lost, stolen or fail, and create e-waste. Cloud: access anywhere, off-site safety and the provider backs up; but it needs internet, has a continuing fee and depends on the provider. Other digital services: records are created automatically; but data is scattered and may be kept for a limited time. A printing example: 3 copies of 60 invoices a week for 50 weeks is 9,000 sheets; printing 1 copy and emailing the rest is 3,000 sheets, a saving of 6,000 sheets or two-thirds.',
    caption: 'Each storage type has a key advantage and a key disadvantage; printing less saves paper.' },
];
