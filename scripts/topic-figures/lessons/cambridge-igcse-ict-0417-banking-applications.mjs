import { fig, C, T, card, arrow, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-banking-applications';
const steps = [
  ['Insert card', 'Chip read'],
  ['Enter PIN', 'Checked (card kept after repeated wrong attempts)'],
  ['Choose service and amount', ''],
  ["Request sent to the bank's computer", 'Card not stolen? Enough funds? Within daily limit?'],
  ['Authorised', 'Account debited'],
  ['Card returned, then cash dispensed', ''],
  ['Receipt printed', 'If requested'],
];
export const figures = [fig({
  name: '01-atm-withdrawal', after: '### Worked example: withdrawing cash',
  title: 'An ATM cash withdrawal, in order',
  alt: "Seven numbered steps in order: insert card and chip is read; enter PIN, which is checked; choose service and amount; request sent to the bank's computer, which checks the card is not stolen, there are enough funds and the daily limit is not exceeded; authorised and account debited; card returned then cash dispensed; receipt printed if requested. A bracket marks steps 4 and 5 as the bank's computer deciding, not the ATM.",
  caption: "ATM withdrawal in order. The bank's computer, not the ATM, checks the funds.",
}, () => {
  let s = '';
  const x = 90, w = 520, h = 58, gap = 22;
  let y = TOP;
  const ys = [];
  steps.forEach(([a, b], i) => {
    const bank = i === 3 || i === 4;
    s += `<circle cx="${x - 36}" cy="${y + h / 2}" r="17" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>` + T(x - 36, y + h / 2 + 6, String(i + 1), { size: 18, weight: 700, anchor: 'middle' });
    s += card(x, y, w, a, b, { h, size: 16, fill: bank ? C.tealLight : C.panel, edge: bank ? C.tealDark : C.panelEdge, align: 'center' }).svg;
    ys.push(y);
    y += h;
    if (i < steps.length - 1) { s += arrow(x + w / 2, y + 2, x + w / 2, y + gap - 2, {}); y += gap; }
  });
  const top = ys[3], bot = ys[4] + h;
  const bx = x + w + 24;
  s += `<path d="M${bx - 8},${top} L${bx + 8},${top} L${bx + 8},${bot} L${bx - 8},${bot}" fill="none" stroke="${C.tealDark}" stroke-width="3.5"/>`;
  s += card(bx + 24, top + 6, 190, "The bank's computer decides", 'Not the ATM', { h: bot - top - 12, size: 16, fill: C.tealLight, edge: C.tealDark, align: 'center' }).svg;
  return { svg: s, h: y };
})];
