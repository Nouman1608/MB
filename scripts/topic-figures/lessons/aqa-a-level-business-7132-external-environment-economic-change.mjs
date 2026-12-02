// Figures for AQA A-level Business 7132, 3.2.1 External environment: economic change (exchange rate effects).
import { C, table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-external-environment-economic-change';

function pound() {
  const cols = [{ w: 200, bold: true }, { w: 300 }, { w: 300 }];
  const tb = table(50, 100, cols, [
    ['', 'Weaker pound', 'Stronger pound'],
    ['UK exports', 'Cheaper abroad', 'Dearer abroad'],
    ['Imports', 'Dearer', 'Cheaper'],
    ['Imported inputs', 'Dearer', 'Cheaper'],
    ['Tourism and travel', 'Inbound tourism rises', 'Overseas travel cheaper for UK residents'],
  ], { size: 17 });
  const y = 100 + tb.h + 30;
  return fin('Exchange rate effects', [tb.svg], y, [
    'A weaker pound is not automatically good.',
    'The effect depends on how much of the business’s costs and revenues are overseas',
    'and how price-sensitive its customers are.',
  ]);
}

export const figures = [
  { name: '01-pound-effects', after: '## Exchange rates', svg: pound(),
    alt: 'Table comparing a weaker pound with a stronger pound. A weaker pound makes UK exports cheaper abroad, imports and imported inputs dearer, and raises inbound tourism. A stronger pound makes exports dearer abroad, imports and imported inputs cheaper, and makes overseas travel cheaper for UK residents.',
    caption: 'What a weaker and a stronger pound do to exports, imports and inputs.' },
];
