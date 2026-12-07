// Figures for OCR A Level Business H431, Promotion: Sunbeam Juice cost per sale.
import { C, svg, t, rect, fin, same } from './_ocr-bus-prodlc-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-promotion';

function cps() {
  const opts = [
    ['Television', 70000, 2000000, 0.004, 8000, 8.75],
    ['Social media', 30000, 400000, 0.015, 6000, 5.00],
    ['Coupons and sampling in store', 20000, 25000, 0.12, 3000, 6.67],
    ['Email (drip series)', 6000, 50000, 0.024, 1200, 5.00],
  ];
  const f = (n) => n.toLocaleString('en-GB');
  const pc = (r) => +(r * 100).toFixed(1) + '%';
  opts.forEach(([n, c, r, p, s, cp]) => { same(Math.round(r * p), s, 'sales ' + n); same(+(c / s).toFixed(2), cp, 'cps ' + n); });
  const o = [];
  const x0 = 470, sc = 330 / 9;
  o.push(t(40, 118, 'Option and workings', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(x0, 118, 'Cost per sale', { size: 16, weight: 700, fill: C.tealDark }));
  opts.forEach(([n, c, r, p, s, cp], i) => {
    const y = 136 + i * 92;
    const col = C.tealDark;
    o.push(rect(30, y - 4, 840, 84, i % 2 ? '#ffffff' : '#eef3f2', C.panelEdge, 2, 8));
    o.push(t(46, y + 24, n, { size: 18, weight: 700 }));
    o.push(t(46, y + 48, `${f(r)} reached × ${pc(p)} = ${f(s)} sales`, { size: 15, fill: C.muted }));
    o.push(t(46, y + 68, `£${f(c)} ÷ ${f(s)} sales`, { size: 15, fill: C.muted }));
    o.push(rect(x0, y + 14, cp * sc, 40, col, col, 0, 6));
    o.push(t(x0 + cp * sc + 12, y + 41, '£' + cp.toFixed(2), { size: 19, weight: 700 }));
  });
  o.push(`<line x1="${x0}" y1="128" x2="${x0}" y2="${136 + 4 * 92 - 12}" stroke="${C.ink}" stroke-width="3"/>`);
  return fin('Sunbeam Juice: cost per sale', o, 136 + 4 * 92 + 8, [
    'Cost per sale = cost ÷ sales; sales = people reached × purchase rate',
    'Cost per sale does not capture awareness or brand value.',
    'The best mix depends on the objective.',
  ]);
}

export const figures = [
  { name: '01-cost-per-sale', after: '### Worked example 1: comparing cost per sale', svg: cps(),
    alt: 'Bar chart of cost per sale for four Sunbeam Juice promotion options. Television: 70,000 pounds for 8,000 sales, 8.75 pounds each. Social media: 30,000 pounds for 6,000 sales, 5.00 pounds. Coupons and sampling in store: 20,000 pounds for 3,000 sales, 6.67 pounds. Email drip series: 6,000 pounds for 1,200 sales, 5.00 pounds.',
    caption: 'Sunbeam Juice: sales and cost per sale for four promotion options.' },
];
