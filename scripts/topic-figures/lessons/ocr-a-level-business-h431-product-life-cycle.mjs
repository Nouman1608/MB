// Figures for OCR A Level Business H431, The product life cycle (Zest Fizz sales, years 1 to 10).
import { C, svg, t, rect, line, dot, fin, pct, sgn, same } from './_ocr-bus-prodlc-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-product-life-cycle';

function plc() {
  const sales = [120, 480, 1150, 2100, 2900, 3350, 3420, 3380, 3100, 2550];
  const printed = [300.0, 139.6, 82.6, 38.1, 15.5, 2.1, -1.2, -8.3, -17.7];
  const ch = sales.slice(1).map((v, i) => +pct(sales[i], v).toFixed(1));
  ch.forEach((v, i) => same(v, printed[i], 'pct' + i));
  const o = [];
  const x0 = 90, base = 420, top = 150, sc = (base - 200) / 3500, cw = 76;
  const cx = (i) => x0 + cw * (i + 0.5);
  const stages = [
    ['Introduction', 0, 0, '#e6eef2'], ['Growth', 1, 4, '#dce9e7'], ['Maturity', 5, 7, '#f2e7b8'], ['Decline', 8, 9, '#f3d9c8'],
  ];
  stages.forEach(([n, a, b, f]) => {
    o.push(rect(x0 + a * cw, top, (b - a + 1) * cw, base - top, f, f, 0, 0));
    o.push(t(x0 + (a + b + 1) * cw / 2, top - 10, n, { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  });
  [1000, 2000, 3000].forEach((v) => {
    o.push(`<line x1="${x0}" y1="${base - v * sc}" x2="${x0 + 10 * cw}" y2="${base - v * sc}" stroke="#ffffff" stroke-width="2"/>`);
    o.push(t(x0 - 8, base - v * sc + 5, fmt(v), { size: 14, anchor: 'end', fill: C.muted }));
  });
  o.push(t(x0 - 8, base + 5, '0', { size: 14, anchor: 'end', fill: C.muted }));
  o.push(line(x0, base, x0 + 10 * cw, base, C.ink, 3));
  o.push(line(x0, top, x0, base, C.ink, 3));
  o.push(t(x0 - 70, 104, 'Sales (£000)', { size: 16, weight: 700 }));
  const pts = sales.map((v, i) => [cx(i), base - v * sc]);
  o.push(`<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${C.tealDark}" stroke-width="4.5" stroke-linejoin="round"/>`);
  pts.forEach((p, i) => {
    o.push(dot(p[0], p[1], C.mustard, 7));
  });
  const lab = (i) => {
    const v = sales[i];
    let dy = -16, dx = 0, anchor = 'middle';
    if (i === 0) dy = -16;
    if (i >= 5 && i <= 6) dy = -16;
    if (i === 4) { dx = -6; dy = -14; anchor = 'end'; }
    if (i === 3) { dx = -10; dy = -10; anchor = 'end'; }
    if (i === 2) { dx = -10; dy = -10; anchor = 'end'; }
    if (i === 1) { dx = -10; dy = -10; anchor = 'end'; }
    if (i >= 7) { dx = 12; dy = -12; anchor = 'start'; }
    return t(pts[i][0] + dx, pts[i][1] + dy, fmt(v), { size: 14, weight: 700, anchor });
  };
  sales.forEach((_, i) => o.push(lab(i)));
  // years and % row
  sales.forEach((_, i) => o.push(t(cx(i), base + 24, String(i + 1), { size: 15, weight: 700, anchor: 'middle' })));
  o.push(t(x0 + 10 * cw / 2, base + 50, 'Year', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(rect(x0, base + 62, 10 * cw, 34, '#ffffff', C.panelEdge, 2, 6));
  o.push(t(x0 - 8, base + 84, 'Change', { size: 14, weight: 700, anchor: 'end', fill: C.tealDark }));
  ch.forEach((v, i) => o.push(t(cx(i + 1), base + 84, sgn(v) + '%', { size: 14, weight: 700, anchor: 'middle', fill: v < 0 ? C.rust : C.ink })));
  return fin('Zest Fizz: sales over its life cycle', o, base + 114, [
    'Reading the stages',
    'Sales rise until year 7, but the percentage growth is already falling from year 3.',
    'The stage boundaries are judgements: another analyst might start decline in year 8.',
  ]);
}

function fmt(n) { return n.toLocaleString('en-GB'); }

function payback() {
  const rows = [
    ['Cost', '£300,000', '£600,000'],
    ['Extra sales a year', '£500,000', '£900,000'],
    ['Margin on extra sales', '35%', '30%'],
    ['Extra contribution a year', '£175,000', '£270,000'],
    ['Payback on forecast', '1.71 years', '2.22 years'],
    ['Payback at half the forecast sales', '3.43 years', '4.44 years'],
  ];
  const A = [300000, 500000, 0.35], B = [600000, 900000, 0.30];
  const ca = A[1] * A[2], cb = B[1] * B[2];
  same(ca, 175000, 'ca'); same(cb, 270000, 'cb');
  same(+(A[0] / ca).toFixed(2), 1.71, 'pa'); same(+(B[0] / cb).toFixed(2), 2.22, 'pb');
  same(+(A[0] / (ca / 2)).toFixed(2), 3.43, 'pa2'); same(+(B[0] / (cb / 2)).toFixed(2), 4.44, 'pb2');
  return rows;
}
payback();

export const figures = [
  { name: '01-zest-fizz-plc', after: '## Worked example 1: interpreting sales data', svg: plc(),
    alt: 'Line chart of Zest Fizz annual sales in thousands of pounds for years 1 to 10: 120, 480, 1,150, 2,100, 2,900, 3,350, 3,420, 3,380, 3,100 and 2,550. Year 1 is shaded introduction, years 2 to 5 growth, years 6 to 8 maturity and years 9 to 10 decline. Year-on-year changes are shown under the axis: plus 300.0, 139.6, 82.6, 38.1, 15.5, 2.1 percent, then minus 1.2, 8.3 and 17.7 percent.',
    caption: 'Zest Fizz sales over its life cycle, with the year-on-year percentage change and the stage given to each year.' },
];
