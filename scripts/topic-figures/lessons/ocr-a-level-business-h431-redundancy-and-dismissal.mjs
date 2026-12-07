// Figures for OCR A Level Business H431, Redundancy and dismissal: Pelham Plastics first-year costs and benefit.
import { C, svg, t, rect, line, fin, same } from './_ocr-bus-prodlc-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-redundancy-and-dismissal';

function waterfall() {
  const wage = 520, n = 10, yrs = 6, weeksPerYr = 2, notice = 4;
  const redPay = n * weeksPerYr * yrs * wage, noticePay = n * notice * wage, saving = n * wage * 52;
  same(redPay, 62400, 'red'); same(noticePay, 20800, 'notice'); same(redPay + noticePay, 83200, 'direct'); same(saving, 270400, 'saving');
  const lost = 0.04 * 4500000; same(lost, 180000, 'lost');
  const net = saving - redPay - noticePay - lost; same(net, 7200, 'net');
  same(+((redPay + noticePay) / saving * 12).toFixed(1), 3.7, 'months');
  const f = (v) => '£' + v.toLocaleString('en-GB');
  const base = 440, sc = 290 / 300000, x0 = 120, bw = 116, step = 148;
  const Y = (v) => base - v * sc;
  const bars = [
    ['Annual wage saving', 0, saving, C.tealDark, '+' + f(saving)],
    ['Redundancy pay', saving - redPay, saving, C.rust, '−' + f(redPay)],
    ['Notice pay', saving - redPay - noticePay, saving - redPay, C.rust, '−' + f(noticePay)],
    ['Output lost from the 90 who stay', net, saving - redPay - noticePay, C.rust, '−' + f(lost)],
    ['Net first-year benefit', 0, net, C.tealDark, f(net)],
  ];
  const o = [];
  [0, 100000, 200000, 300000].forEach((v) => {
    o.push(`<line x1="${x0 - 14}" y1="${Y(v)}" x2="${x0 + 5 * step - 20}" y2="${Y(v)}" stroke="#d6e0de" stroke-width="2"/>`);
    o.push(t(x0 - 22, Y(v) + 5, v ? (v / 1000) + 'k' : '0', { size: 14, anchor: 'end', fill: C.muted }));
  });
  o.push(t(40, 118, 'First year (£)', { size: 16, weight: 700 }));
  bars.forEach(([name, lo, hi, col, lab], i) => {
    const x = x0 + i * step;
    o.push(rect(x, Y(hi), bw, Math.max(3, (hi - lo) * sc), col, col, 0, 4));
    o.push(t(x + bw / 2, Y(hi) - 10, lab, { size: 17, weight: 700, anchor: 'middle' }));
    const words = name.split(' '); const L = []; let cur = '';
    words.forEach((w) => { if ((cur + ' ' + w).trim().length > 16) { L.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }); L.push(cur);
    L.forEach((l, k) => o.push(t(x + bw / 2, base + 26 + k * 20, l, { size: 15, weight: 700, anchor: 'middle' })));
    if (i < 3) o.push(`<line x1="${x + bw}" y1="${Y(i === 0 ? saving : i === 1 ? saving - redPay : saving - redPay - noticePay)}" x2="${x + step}" y2="${Y(i === 0 ? saving : i === 1 ? saving - redPay : saving - redPay - noticePay)}" stroke="${C.muted}" stroke-width="2" stroke-dasharray="5 5"/>`);
  });
  o.push(line(x0 - 14, base, x0 + 5 * step - 20, base, C.ink, 3));
  o.push(rect(48, 548, 24, 18, C.tealDark, C.tealDark, 0, 3)); o.push(t(80, 563, 'Gain', { size: 15 }));
  o.push(rect(150, 548, 24, 18, C.rust, C.rust, 0, 3)); o.push(t(182, 563, 'Cost', { size: 15 }));
  return fin('Pelham Plastics: ten redundancies, first-year result', o, 590, [
    'Direct costs £83,200 (£62,400 + £20,800) pay back in 3.7 months.',
    'But a 4% fall in the output of the 90 survivors costs £180,000,',
    'so the net first-year benefit is only £7,200.',
  ]);
}

export const figures = [
  { name: '01-pelham-cost', after: '### Worked example 1: costing a redundancy programme', svg: waterfall(),
    alt: 'Waterfall chart for Pelham Plastics making 10 redundancies. Annual wage saving of 270,400 pounds, less redundancy pay of 62,400 pounds, less notice pay of 20,800 pounds, less 180,000 pounds of lost output from the 90 remaining staff, leaves a net first-year benefit of 7,200 pounds.',
    caption: 'Pelham Plastics: the wage saving from 10 redundancies, less direct costs and lost output, leaves a net first-year benefit of £7,200.' },
];
