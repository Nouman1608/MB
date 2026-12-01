// Figures for IB DP Business 1.6 Multinational companies.
// Content is the lesson's own method for following the money (no example numbers).
import { C, t, arrow, fin, box, row } from './_ibdp-business-helpers.mjs';

export const slug = 'ib-dp-business-1-6';

function money() {
  const o = [];
  const p = box(50, 100, 210, { title: 'Profit', body: 'Earned in the host country', tone: 'cream', h: 100 });
  const a = box(360, 100, 250, { title: 'After-tax profit', body: 'Profit × (1 − tax rate)', tone: 'cream', h: 100 });
  o.push(p.svg, a.svg);
  o.push(arrow(264, 150, 356, 150, { color: C.olive, marker: 'ahO' }));
  o.push(t(310, 136, 'tax', { size: 15, weight: 700, anchor: 'middle', fill: C.olive }));
  const yb = 300;
  const stay = box(50, yb, 470, { title: 'Stays in the host country', body: ['Wages', 'Local purchases (local content)', 'Tax', 'Reinvested profit'], tone: 'teal', anchor: 'start' });
  const leave = box(560, yb, 290, { title: 'Leaves the host country', body: ['Repatriated profit', 'Payments for imported inputs'], tone: 'rust', anchor: 'start', h: stay.h });
  o.push(stay.svg, leave.svg);
  o.push(arrow(155, 204, 155, yb - 4, { color: C.tealDark, marker: 'ahT' }));
  o.push(t(168, 250, 'tax paid to', { size: 14, fill: C.tealDark }), t(168, 268, 'host government', { size: 14, fill: C.tealDark }));
  o.push(arrow(430, 204, 340, yb - 4, { color: C.tealDark, marker: 'ahT' }));
  o.push(t(405, 262, 'part reinvested', { size: 14, fill: C.tealDark }));
  o.push(arrow(540, 204, 640, yb - 4, { color: C.rust, marker: 'ahR' }));
  o.push(t(640, 240, 'share sent home', { size: 14, fill: C.rust }));
  return fin('Following an MNC\'s money', o, yb + stay.h + 34, [
    'Repatriated = after-tax profit × share sent home.',
    'Kept in the host country = wages + local purchases + tax + reinvested profit.',
    'Repatriated profit alone does not prove the MNC brings nothing: count what stays.',
  ]);
}

export const figures = [
  { name: '01-following-the-money', after: '## Following the money', svg: money(),
    alt: 'Flow diagram of an MNC\'s profit in a host country. Profit minus tax gives after-tax profit, equal to profit times one minus the tax rate. Tax, wages, local purchases and reinvested profit stay in the host country. Repatriated profit, equal to after-tax profit times the share sent home, and payments for imported inputs leave it.',
    caption: 'What stays in the host country (wages, local purchases, tax, reinvested profit) and what leaves (repatriated profit, imports).' },
];
