// Figures for OCR A Level Business H431, Methods of production: total cost of job, batch and flow (Fenwick Cabinets).
import { C, svg, t, line, dot, axes, table, fin, num } from './_ocr-bus-1-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-methods-of-production';

function costs() {
  const o = [];
  const x0 = 130, y0 = 430, pw = 520, ph = 280;
  const xmax = 20000, ymax = 1000000;
  const X = (v) => x0 + (v / xmax) * pw;
  const Y = (v) => y0 - (v / ymax) * ph;
  const M = { job: [20000, 45], batch: [60000, 32], flow: [300000, 18] };
  const tc = (m, q) => M[m][0] + M[m][1] * q;
  [0, 250000, 500000, 750000, 1000000].forEach((v) => {
    o.push(line(x0 - 8, Y(v), x0, Y(v), C.ink, 2));
    o.push(t(x0 - 14, Y(v) + 6, v ? '£' + num(v) : '0', { size: 15, anchor: 'end', fill: C.muted }));
  });
  [0, 5000, 10000, 15000, 20000].forEach((v) => {
    o.push(line(X(v), y0, X(v), y0 + 8, C.ink, 2));
    o.push(t(X(v), y0 + 28, num(v), { size: 15, anchor: 'middle', fill: C.muted }));
  });
  o.push(axes(x0, y0, pw + 80, ph + 40, '', 'Total cost'));
  o.push(t(x0 + pw + 80, y0 + 56, 'Units made', { size: 18, weight: 700, anchor: 'end' }));
  const col = { job: C.rust, batch: C.blue, flow: C.tealDark };
  ['job', 'batch', 'flow'].forEach((m) => o.push(line(X(0), Y(tc(m, 0)), X(20000), Y(tc(m, 20000)), col[m], 5)));
  const lab = { job: ['Job', -4], batch: ['Batch', -8], flow: ['Flow', 12] };
  ['job', 'batch', 'flow'].forEach((m) => o.push(t(X(20000) + 14, Y(tc(m, 20000)) + 6 + lab[m][1], lab[m][0], { size: 17, weight: 700, fill: col[m] })));
  const q1 = 40000 / 13, q2 = 240000 / 14;
  o.push(dot(X(q1), Y(tc('job', q1)), C.mustard, 9));
  o.push(dot(X(q2), Y(tc('batch', q2)), C.mustard, 9));
  o.push(t(X(q1) + 16, Y(tc('job', q1)) + 34, 'Job = batch at 3,077 units', { size: 15, weight: 700 }));
  o.push(t(X(q2) - 20, Y(tc('batch', q2)) + 44, 'Batch = flow at 17,143 units', { size: 15, weight: 700 }));
  const y = 510;
  o.push(t(50, y, 'Unit cost at three outputs (£ a unit)', { size: 18, weight: 700, fill: C.tealDark }));
  const lo = { fill: '#dce9e7', bold: true };
  const tb = table(50, y + 14, [{ w: 140, bold: true }, { w: 130, align: 'middle' }, { w: 150, align: 'middle' }, { w: 120, align: 'middle' }, { w: 130, align: 'middle' }, { w: 130, align: 'middle' }], [
    ['Method', 'Fixed cost', 'Variable cost a unit', '2,000 units', '10,000 units', '50,000 units'],
    ['Job', '£20,000', '£45', { s: '£55', ...lo }, '£47', '£45.40'],
    ['Batch', '£60,000', '£32', '£62', { s: '£38', ...lo }, '£33.20'],
    ['Flow', '£300,000', '£18', '£168', '£48', { s: '£24', ...lo }],
  ], { size: 16 });
  o.push(tb.svg);
  return fin('Production methods: total cost', o, y + 14 + tb.h + 26, [
    'Shaded = lowest unit cost at that output.',
    'Lower fixed cost wins at low output; lower variable cost wins at high output.',
    'Unit cost = (fixed cost + variable cost per unit × output) ÷ output.',
  ]);
}

export const figures = [
  { name: '01-method-cost', after: '### Worked example 1: unit cost at different volumes', svg: costs(),
    alt: 'Line graph of total cost against units made for three production methods at Fenwick Cabinets. Job: £20,000 fixed plus £45 a unit. Batch: £60,000 plus £32 a unit. Flow: £300,000 plus £18 a unit. Job and batch cost the same at 3,077 units; batch and flow cost the same at 17,143 units. A table gives unit costs: at 2,000 units job £55, batch £62, flow £168; at 10,000 units £47, £38, £48; at 50,000 units £45.40, £33.20, £24.',
    caption: 'Fenwick Cabinets: total cost of job, batch and flow production, and unit costs at three outputs (invented figures).' },
];
