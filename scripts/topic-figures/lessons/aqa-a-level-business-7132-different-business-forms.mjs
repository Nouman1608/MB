// Figures for AQA A-level Business 7132, 3.1.2 Different business forms (changing form).
import { C, table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-different-business-forms';

function changing() {
  const cols = [{ w: 190, bold: true }, { w: 300 }, { w: 310 }];
  const tb = table(50, 100, cols, [
    ['Change of form', 'Why', 'Drawbacks'],
    ['Sole trader to Ltd', 'Limit risk; bring in investors', 'Some loss of control; registration and published accounts'],
    ['Ltd to plc', 'Raise large capital; let shareholders sell easily', 'Flotation cost; takeover risk; short-term pressure'],
    ['plc to Ltd', 'Escape market pressure; regain control', 'Buying out shareholders, often with debt'],
    ['Public to private sector', 'Private finance, efficiency', 'Profit may conflict with service to all'],
  ], { size: 16 });
  const y = 100 + tb.h + 30;
  return fin('Why businesses change form', [tb.svg], y, [
    'Choose a form by five issues:',
    'risk, finance, control, privacy and administration, purpose.',
    'A plc is in the private sector.',
  ]);
}

export const figures = [
  { name: '01-changing-form', after: '## Reasons for changing form', svg: changing(),
    alt: 'Table of four changes of business form with reasons and drawbacks. Sole trader to Ltd limits risk and brings in investors. Ltd to plc raises large capital but brings flotation cost and takeover risk. plc to Ltd escapes market pressure but needs shareholders bought out. Public to private sector brings private finance but profit may conflict with service.',
    caption: 'Changing form: the reasons and the drawbacks.' },
];
