// Figure for OCR A Level Business H431: investment appraisal (Calder Print projects A and B).
import { C, svg, t, rect, lines, table, eq } from './_ocr-bus-12-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-investment-appraisal';

const A = [30000, 35000, 45000, 40000, 30000], B = [60000, 50000, 30000, 20000, 10000], cost = 120000;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const cumA = A.map((_, i) => sum(A.slice(0, i + 1)));
eq(cumA[2], 110000, 'cum3'); eq(cumA[3], 150000, 'cum4'); eq(sum(A), 180000, 'totalA');
eq(3 + (cost - cumA[2]) / A[3], 3.25, 'paybackA'); eq((sum(A) - cost) / 5 / cost * 100, 10, 'arrA');
const df8 = [0.926, 0.857, 0.794, 0.735, 0.681], df12 = [0.893, 0.797, 0.712, 0.636, 0.567];
const pv = (cf, df) => Math.round(cf.reduce((s, c, i) => s + c * df[i], 0));
eq(pv(A, df8), 143335, 'pvA8'); eq(pv(A, df8) - cost, 23335, 'npvA8'); eq(pv(A, df12) - cost, 9175, 'npvA12');
eq(Math.round((2 + (cost - 110000) / B[2]) * 100) / 100, 2.33, 'paybackB'); eq(Math.round((sum(B) - cost) / 5 / cost * 1000) / 10, 8.3, 'arrB'); eq(pv(B, df8) - cost, 23740, 'npvB8');

function fig() {
  const o = [];
  const base = 440, k = 300 / 180000, bw = 56, x0 = 60, step = 80;
  o.push(t(40, 95, 'Project A: cumulative net cash inflow', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(`<line x1="40" y1="${base}" x2="470" y2="${base}" stroke="${C.ink}" stroke-width="3"/>`);
  cumA.forEach((v, i) => {
    const x = x0 + i * step, h = v * k;
    o.push(rect(x, base - h, bw, h, C.teal, C.tealDark, 3, 5));
    o.push(t(x + bw / 2, base - h + 24, (v / 1000) + 'k', { size: 15, weight: 700, anchor: 'middle' }));
    o.push(t(x + bw / 2, base + 26, 'Year ' + (i + 1), { size: 15, anchor: 'middle' }));
  });
  const ly = base - cost * k;
  o.push(`<line x1="40" y1="${ly}" x2="470" y2="${ly}" stroke="${C.rust}" stroke-width="3" stroke-dasharray="8 6"/>`);
  o.push(t(60, ly - 12, 'Cost £120,000', { size: 16, weight: 700, fill: C.rust }));
  o.push(lines(60, 130, ['After year 3, £10,000 is still to', 'recover; year 4’s inflow is £40,000.', 'Payback = 3 + 10,000 ÷ 40,000', '= 3.25 years'], { size: 15, lh: 22 }));
  const tb = table(500, 110, [{ w: 90, bold: true }, { w: 185 }, { w: 105 }], [
    ['', 'Project A', 'Project B'],
    ['Payback', '3.25 years', '2.33 years'],
    ['ARR', '(180,000 − 120,000) ÷ 5 ÷ 120,000 = 10%', '8.3%'],
    ['NPV at 8%', '143,335 − 120,000 = +£23,335', '+£23,740'],
  ], { size: 15, pad: 8 });
  o.push(tb.svg);
  o.push(lines(500, 110 + tb.h + 30, ['Project B costs £120,000 too; its', 'inflows fall from £60,000 to £10,000.', 'At 12%, Project A’s NPV is +£9,175.'], { size: 15, lh: 22, fill: C.muted }));
  o.push(t(450, 525, 'Calder Print (invented). Both projects cost £120,000.', { size: 15, anchor: 'middle', fill: C.muted }));
  return svg(900, 550, 'Appraising two projects: payback, ARR and NPV', o.join(''));
}

export const figures = [
  { name: '01-calder', after: '## Worked example 2: choosing between projects', svg: fig(),
    alt: 'Project A cumulative net cash inflow bars: 30,000 after year 1, 65,000, 110,000, 150,000 and 180,000 after year 5, against a dashed cost line at 120,000 pounds; after year 3 £10,000 is still to recover and year 4 brings 40,000, so payback is 3.25 years. Table: Project A payback 3.25 years, ARR 10 percent, NPV at 8 percent plus 23,335 pounds; Project B payback 2.33 years, ARR 8.3 percent, NPV at 8 percent plus 23,740 pounds. At 12 percent Project A NPV is plus 9,175 pounds.',
    caption: 'Calder Print: payback, ARR and NPV for Project A, with Project B alongside.' },
];
