// Brackenfield Dairy: four finance objectives tested against this year's figures.
import { C, svg, t, fin, table, GOOD, BAD } from './_ocr-bus-afin-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-accounting-and-finance-objectives';

function build() {
  const yes = (s) => ({ s, fill: GOOD, bold: true });
  const no = (s) => ({ s, fill: BAD, bold: true });
  const tb = table(50, 120, [{ w: 255 }, { w: 285 }, { w: 100, align: 'middle' }, { w: 160, align: 'middle' }], [
    ['Objective', 'Calculation (£)', 'Result', 'Target met?'],
    ['Net profit margin at least 8%', '280,000 ÷ 4,000,000 × 100', { s: '7.0%', bold: true }, no('No: missed')],
    ['ROCE at least 12%', '330,000 ÷ 2,100,000 × 100', { s: '15.7%', bold: true }, yes('Yes: met')],
    ['Gearing at most 40%', '700,000 ÷ 2,100,000 × 100', { s: '33.3%', bold: true }, yes('Yes: met')],
    ['Current ratio at least 1.5', '600,000 ÷ 380,000', { s: '1.58', bold: true }, yes('Yes: met')],
  ], { size: 17, zebra: false });
  const parts = [tb.svg];
  return fin('Brackenfield Dairy: finance targets tested', parts, 120 + tb.h + 30, [
    'Three of the four targets are met; the net profit margin is the one missed.',
    'A £600,000 loan would take gearing to 48.1%, above the 40% limit:',
    '(700,000 + 600,000) ÷ (2,100,000 + 600,000) × 100.',
    'A finance objective can therefore constrain a debt-funded expansion.',
  ]);
}

export const figures = [
  { name: '01-targets-tested', after: '## Worked example 1: using objectives to judge performance', svg: build(),
    alt: 'Table testing four finance objectives for Brackenfield Dairy. Net profit margin target at least 8%: result 7.0%, missed. ROCE at least 12%: 15.7%, met. Gearing at most 40%: 33.3%, met. Current ratio at least 1.5: 1.58, met. A 600,000 pound loan would raise gearing to 48.1 percent, above the limit.',
    caption: 'Brackenfield Dairy: three of four finance objectives are met, and a £600,000 loan would breach the gearing limit.' },
];
