import { C, svg, tx, rect, card, takeaway, takeH, mk, arrow, para, paraN, wrap, lines, LH } from '../oxfordaqa-igcse-business-helpers.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-stakeholders';
export const figures = [];
const add = mk(figures);

// 01 The six stakeholders
{
  const rows = [
    ['Owners', 'High profit and dividends; growing value', 'Voting; choosing managers; deciding how profit is used'],
    ['Employees', 'High pay; job security; good conditions', 'Working harder or less; leaving; strikes; unions'],
    ['Customers', 'Quality, fair prices, good service', 'Buying elsewhere; reviews; recommendations'],
    ['Local community', 'Low pollution, noise and traffic; jobs', 'Protests; complaints; influencing planning permission'],
    ['Government', 'Tax; legal compliance; jobs', 'Laws; taxes; licences; grants'],
    ['Suppliers', 'Regular orders; prompt payment; fair prices', 'Raising prices; refusing supply; late delivery'],
  ];
  let b = '';
  rows.forEach(([h, wants, infl], i) => {
    const x = 30 + (i % 2) * 430, y = 110 + Math.floor(i / 2) * 222;
    const nw = paraN(wants, 372, 17), ni = paraN(infl, 372, 16);
    b += rect(x, y, 410, 208, C.panel, C.panelEdge) + rect(x, y, 410, 46, C.teal, C.tealDark, 12, 2.5) + tx(x + 205, y + 32, h, { size: 21, weight: 700, anchor: 'middle' });
    b += tx(x + 18, y + 74, 'Wants', { size: 15, weight: 700, fill: C.tealDark });
    b += para(x + 18, y + 96, wants, 372, { size: 17 });
    const y2 = y + 96 + (nw - 1) * 23 + 32;
    b += tx(x + 18, y2, 'Can influence by', { size: 15, weight: 700, fill: C.rust });
    b += para(x + 18, y2 + 22, infl, 372, { size: 16, fill: C.muted });
  });
  const ty = 110 + 3 * 222 + 4, tk = 'A stakeholder is not the same as a shareholder.';
  b += takeaway(ty, 'Say what each stakeholder wants and how they are affected.', tk);
  add('01-six-stakeholders',
    svg(900, ty + takeH(tk) + 26, 'The six stakeholders', b),
    'Six stakeholders with what they want and how they can influence the business. Owners want high profit and dividends and influence by voting and choosing managers. Employees want high pay, job security and good conditions and can work harder or less, leave or strike. Customers want quality, fair prices and good service and can buy elsewhere. The local community wants low pollution, noise and traffic and jobs and can protest or influence planning permission. Government wants tax, legal compliance and jobs and sets laws, taxes and licences. Suppliers want regular orders, prompt payment and fair prices and can raise prices or refuse supply.',
    'Each stakeholder wants something different and has different ways to influence the business.',
    '## The main stakeholders and what they want');
}

// 02 Pay rise against dividends
{
  const S = 700 / 200000, X0 = 100;
  let b = tx(450, 100, 'Profit $200,000; wage bill $1,200,000; staff ask for a 4% pay rise', { size: 18, anchor: 'middle', fill: C.muted });
  b += tx(30, 188, 'Profit', { size: 20, weight: 700 });
  b += rect(X0 + 40, 150, 200000 * S, 64, C.cream, C.olive, 0, 2.5) + tx(X0 + 40 + 100000 * S, 190, '$200,000', { size: 22, weight: 700, anchor: 'middle' });
  b += tx(30, 318, 'After', { size: 20, weight: 700 }) + tx(30, 342, 'the rise', { size: 16, fill: C.muted });
  b += rect(X0 + 40, 280, 152000 * S, 64, C.teal, C.ink, 0, 2.5) + tx(X0 + 40 + 76000 * S, 320, '$152,000 left', { size: 20, weight: 700, anchor: 'middle' });
  b += rect(X0 + 40 + 152000 * S, 280, 48000 * S, 64, '#f6e6da', C.rust, 0, 2.5) + tx(X0 + 40 + 176000 * S, 320, '$48,000', { size: 18, weight: 700, anchor: 'middle', fill: C.rust });
  b += tx(X0 + 40 + 176000 * S, 372, 'cost of 4% pay rise', { size: 16, anchor: 'middle', fill: C.rust });
  b += tx(450, 432, '4% x $1,200,000 = $48,000', { size: 20, weight: 700, anchor: 'middle' }) + tx(450, 464, '$48,000 / $200,000 = a 24% fall in the dividend budget', { size: 20, weight: 700, anchor: 'middle', fill: C.rust });
  const ty = 500, tk = 'Employees gain and owners lose, so a compromise such as a smaller rise plus a bonus may help.';
  b += takeaway(ty, 'Higher pay reduces the profit available for dividends.', tk);
  add('02-pay-rise-against-dividends',
    svg(900, ty + takeH(tk) + 26, 'A conflict: pay against dividends', b),
    'A company has a profit of $200,000. A 4% pay rise on a $1,200,000 wage bill costs $48,000, leaving $152,000 for dividends, a 24% fall.',
    'A pay rise for employees is paid for out of the profit that would have gone to the owners.',
    '## Conflicts between stakeholders');
}
