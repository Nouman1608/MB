// Figures for IB DP Business 3.6 Debt/equity ratio analysis (HL).
// Formulae are the guide's own; the cash-gap timeline is schematic, not to scale, with no example numbers.
import { C, t, arrow, fin, box, row, rect } from './_ibdp-business-helpers.mjs';

export const slug = 'ib-dp-business-3-6';

function formulae() {
  const o = [];
  const r = row(50, 100, [260, 260, 260], [
    { title: 'Stock turnover (times)', body: 'cost of sales ÷ average stock', tone: 'teal', size: 15 },
    { title: 'Stock turnover (days)', body: '(average stock ÷ cost of sales) × 365', tone: 'teal', size: 15 },
    { title: 'Gearing ratio', body: '(non-current liabilities ÷ capital employed) × 100', tone: 'rust', size: 15 },
  ], 10);
  o.push(r.svg);
  const y2 = 100 + r.h + 14;
  const r2 = row(50, y2, [395, 395], [
    { title: 'Debtor days', body: '(debtors ÷ total sales revenue) × 365', tone: 'blue', size: 15 },
    { title: 'Creditor days', body: '(creditors ÷ cost of sales) × 365', tone: 'cream', size: 15 },
  ], 10);
  o.push(r2.svg);
  const y3 = y2 + r2.h + 18;
  o.push(t(450, y3 + 16, 'Average stock = (opening stock + closing stock) ÷ 2', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(t(450, y3 + 40, 'Sales revenue goes with debtors; cost of sales goes with stock and creditors.', { size: 16, anchor: 'middle', fill: C.muted }));
  return fin('Efficiency and gearing ratios', o, y3 + 62, [
    'Capital employed = non-current liabilities + equity.',
    'Stock turnover: higher times or fewer days is usually better, but watch for stock-outs.',
    'Debtor days: lower is usually better. Creditor days: higher is better within agreed terms.',
  ]);
}

function cashGap() {
  const o = [];
  const x0 = 70, u = 5.2; // schematic scale only
  const S = 60 * 1, D = 40, Cd = 40; // illustrative bar lengths in units, not data
  const y = 140;
  o.push(t(450, 104, 'How long does the business fund its own trading? (schematic)', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(rect(x0, y, 130 * u * 0 + 300, 40, C.tealLight, C.tealDark, 3, 8), t(x0 + 150, y + 27, 'Stock days: stock is held', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(rect(x0 + 300, y, 200, 40, '#dfe9f6', C.blue, 3, 8), t(x0 + 400, y + 27, 'Debtor days', { size: 17, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(rect(x0, y + 60, 230, 40, C.cream, C.olive, 3, 8), t(x0 + 115, y + 87, 'Creditor days', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(`<line x1="${x0 + 230}" y1="${y + 118}" x2="${x0 + 500}" y2="${y + 118}" stroke="${C.rust}" stroke-width="5"/>`);
  o.push(`<line x1="${x0 + 230}" y1="${y + 108}" x2="${x0 + 230}" y2="${y + 128}" stroke="${C.rust}" stroke-width="5"/><line x1="${x0 + 500}" y1="${y + 108}" x2="${x0 + 500}" y2="${y + 128}" stroke="${C.rust}" stroke-width="5"/>`);
  o.push(t(x0 + 365, y + 152, 'Days the business funds itself', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(x0 - 8, y + 20, 'Buy', { size: 15, anchor: 'end', fill: C.muted }));
  o.push(t(x0 + 530, y + 22, 'Cash returns', { size: 15, fill: C.muted }));
  return fin('The cash gap from the day-counts', o, 340, [
    'Stock days + debtor days − creditor days = rough days the business funds its trading.',
    'A rising figure signals growing pressure on cash. Bar lengths here are not data.',
  ]);
}

export const figures = [
  { name: '01-efficiency-ratio-formulae', after: '## The formulae', svg: formulae(),
    alt: 'The efficiency and gearing formulae. Stock turnover in times is cost of sales divided by average stock. Stock turnover in days is average stock divided by cost of sales times 365. Debtor days is debtors divided by total sales revenue times 365. Creditor days is creditors divided by cost of sales times 365. Gearing ratio is non-current liabilities divided by capital employed times 100.',
    caption: 'The five efficiency and gearing formulae: which figure goes on the bottom.' },
  { name: '02-cash-gap-day-counts', after: '### Combining the day-counts', svg: cashGap(),
    alt: 'Schematic timeline. A long bar shows stock days followed by debtor days. A shorter bar below shows creditor days. The gap between the end of creditor days and the end of debtor days is the number of days the business funds its own trading, equal to stock days plus debtor days minus creditor days. Bar lengths are illustrative, not data.',
    caption: 'Stock days plus debtor days minus creditor days gives the rough days the business funds its own trading.' },
];
