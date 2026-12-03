// Figures for AQA A-level Business 7132, 3.2.3 Globalisation and internationalisation (entry methods).
import { C, table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-globalisation-and-internationalisation';

function entry() {
  const cols = [{ w: 170, bold: true }, { w: 315 }, { w: 315 }];
  const tb = table(50, 100, cols, [
    ['Method', 'Value', 'Limits'],
    ['Export', 'Low cost and risk; flexible', 'Transport costs, tariffs; less control'],
    ['Licensing', 'Low investment; quick; local knowledge', 'Less control of quality; may train a rival'],
    ['Alliance', 'Shares risk and cost; local knowledge', 'Conflicts; profit sharing; know-how leaks'],
    ['Direct investment', 'Full control; close to customers; avoids tariffs', 'High cost and risk; political risk'],
  ], { size: 16 });
  const y = 100 + tb.h + 30;
  return fin('Ways of entering international markets', [tb.svg], y, [
    'Choice depends on resources, risk appetite, control needed, speed and local rules.',
    'Many firms move from exporting to direct investment as a market grows.',
    'Licensing grants rights; it is not direct investment.',
  ]);
}

export const figures = [
  { name: '01-entry-methods', after: '## Methods of entering international markets', svg: entry(),
    alt: 'Table of four ways of entering international markets with value and limits. Export: low cost and risk but less control. Licensing: low investment but less control of quality. Alliance: shares risk and cost but profit sharing. Direct investment: full control but high cost and political risk.',
    caption: 'Entry methods: export, licensing, alliance and direct investment.' },
];
