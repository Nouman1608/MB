// Figure for AQA GCSE Economics 8136, The role of money (3.2.1). The lesson's barter problems and the function that solves each; no numbers.
import { C, svg, t } from '../style.mjs';
import { card, arrow, W } from '../aqa-gcse-economics-helpers.mjs';

export const slug = 'aqa-gcse-economics-8136-the-role-of-money';

function functions() {
  const o = [];
  const y0 = 140, h = 100, gap = 18, lw = 410, rx = 490, rw = 380;
  o.push(t(20 + lw / 2, 118, 'Problem with barter', { size: 19, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(rx + rw / 2, 118, 'Function of money that solves it', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const rows = [
    ['You must find someone who has what you want and wants what you have: a double coincidence of wants.', 'Medium of exchange', 'You sell to anyone for money and buy from anyone with money.'],
    ['Every good has to be valued in terms of every other good.', 'Unit of account', 'Every price is stated in one measure, such as pounds.'],
    ['Many goods rot, wear out or are hard to keep, so wealth is hard to save.', 'Store of value', 'Money can be kept and spent later.'],
    ['Agreeing to repay a debt in sheep next year is risky and hard to measure.', 'Means of deferred payment', 'Debts are fixed in money and repaid over time.'],
  ];
  rows.forEach(([prob, fn, desc], i) => {
    const y = y0 + i * (h + gap);
    o.push(card(20, y, lw, { title: '', body: [prob], fill: '#f3d9c8', edge: C.rust, bsize: 16, h }).svg);
    o.push(arrow(436, y + h / 2, 484, y + h / 2, { w: 4 }));
    o.push(card(rx, y, rw, { title: fn, body: [desc], fill: C.tealLight, edge: C.tealDark, tsize: 20, bsize: 16, h }).svg);
  });
  const by = y0 + 4 * (h + gap) + 6;
  o.push(t(450, by + 24, 'Deferred payment depends on store of value: people accept repayment later only if money will still be worth something.', { size: 15, anchor: 'middle', fill: C.muted }));
  return svg(W, by + 56, 'Barter problems and the functions of money', o.join('\n'));
}

export const figures = [{
  name: '01-barter-to-money',
  after: '## Starting point: life without money',
  svg: functions(),
  alt: 'Four rows pairing a problem with barter with the function of money that solves it: double coincidence of wants and medium of exchange, too many exchange rates and unit of account, goods that rot and store of value, debts in goods and means of deferred payment.',
  caption: 'Each function of money solves a problem that barter creates.',
}];
