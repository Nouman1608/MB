// Plan-Do-Review cycle and the Juniper & Moss forecast test.
import { C, svg, t, fin, rect, line, arrow, box, wrap, GBP } from './_ocr-bus-afin-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-business-plan';

function cycle() {
  const o = [];
  const bw = 230, bh = 118, y = 130, xs = [60, 335, 610];
  const items = [
    ['Plan', ['Set objectives,', 'targets and budgets']],
    ['Do', ['Carry out the plan']],
    ['Review', ['Compare actual with plan,', 'find the causes, feed', 'lessons into the next plan']],
  ];
  items.forEach(([n, body], i) => {
    o.push(rect(xs[i], y, bw, bh, [C.tealLight, C.teal, C.cream][i], [C.tealDark, C.tealDark, C.olive][i], 3, 14));
    o.push(t(xs[i] + bw / 2, y + 36, n, { size: 26, weight: 700, anchor: 'middle', fill: C.tealDark }));
    body.forEach((l, k) => o.push(t(xs[i] + bw / 2, y + 66 + k * 22, l, { size: 16, anchor: 'middle' })));
  });
  o.push(arrow(xs[0] + bw + 4, y + bh / 2, xs[1] - 6, y + bh / 2, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(arrow(xs[1] + bw + 4, y + bh / 2, xs[2] - 6, y + bh / 2, { color: C.tealDark, marker: 'ahT', w: 4 }));
  // return loop under the boxes
  const yb = y + bh + 56;
  o.push(`<path d="M ${xs[2] + bw / 2} ${y + bh + 4} L ${xs[2] + bw / 2} ${yb} L ${xs[0] + bw / 2} ${yb} L ${xs[0] + bw / 2} ${y + bh + 8}" fill="none" stroke="${C.tealDark}" stroke-width="4" stroke-linejoin="round" marker-end="url(#ahT)"/>`);
  o.push(t((xs[0] + xs[2] + bw) / 2, yb - 12, 'Lessons go into the next plan: a repeating loop', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  return fin('The Plan-Do-Review cycle', o, yb + 40, [
    'It improves performance: targets are measurable and causes are found.',
    'The next plan then acts on those causes.',
    'It fails if reviews are skipped, data is poor or staff are blamed.',
  ]);
}

function forecast() {
  const o = [];
  const plan = [3500, 3500, 5000, 8500];
  const low = [2300, 500, -200, 500];
  const yz = 450, sc = 0.03, x0 = 140, cw = 70, gp = 190;
  // axis
  o.push(line(x0 - 30, yz, x0 + 4 * gp - 80, yz, C.ink, 2.5));
  o.push(line(x0 - 30, yz - 9000 * sc - 10, x0 - 30, yz + 40, C.ink, 2.5));
  [0, 2000, 4000, 6000, 8000].forEach((v) => {
    o.push(line(x0 - 38, yz - v * sc, x0 - 30, yz - v * sc, C.ink, 2));
    o.push(t(x0 - 44, yz - v * sc + 5, v.toLocaleString('en-GB'), { size: 14, anchor: 'end', fill: C.muted }));
  });
  o.push(t(x0 - 70, yz - 9000 * sc - 28, 'Closing cash balance (£)', { size: 16, weight: 700 }));
  plan.forEach((p, i) => {
    const xa = x0 + i * gp;
    const l = low[i];
    o.push(rect(xa, yz - p * sc, cw, p * sc, C.teal, C.tealDark, 2.5, 3));
    o.push(t(xa + cw / 2, yz - p * sc - 8, p.toLocaleString('en-GB'), { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
    const xb = xa + cw + 6;
    if (l >= 0) {
      o.push(rect(xb, yz - l * sc, cw, l * sc, BADFILL, C.rust, 2.5, 3));
      o.push(t(xb + cw / 2, yz - l * sc - 8, l.toLocaleString('en-GB'), { size: 16, weight: 700, anchor: 'middle', fill: C.rust }));
    } else {
      o.push(rect(xb, yz, cw, -l * sc, BADFILL, C.rust, 2.5, 3));
      o.push(t(xb + cw / 2, yz - 8, '−200', { size: 16, weight: 700, anchor: 'middle', fill: C.rust }));
    }
    o.push(t(xa + cw + 3, yz + 30, 'Month ' + (i + 1), { size: 16, weight: 700, anchor: 'middle' }));
  });
  // key
  o.push(rect(140, 96, 20, 16, C.teal, C.tealDark, 2, 3) + t(166, 110, 'Planned closing balance', { size: 15 }));
  o.push(rect(400, 96, 20, 16, BADFILL, C.rust, 2, 3) + t(426, 110, 'Receipts 20% lower, payments unchanged', { size: 15 }));
  return fin('Juniper &amp; Moss: testing the forecast', o, yz + 70, [
    'Planned: cash never runs out; the lowest balance is £3,500.',
    'With receipts one fifth lower the balance is −£200 in month 3.',
    'The business opens with £15,000 in cash.',
    'So arrange an overdraft facility before opening.',
  ]);
}
const BADFILL = '#f3d9c8';

export const figures = [
  { name: '01-plan-do-review', after: '## Plan-Do-Review', svg: cycle(),
    alt: 'Cycle diagram. Plan (set objectives, targets and budgets) leads to Do (carry out the plan), which leads to Review (compare actual with plan, find the causes, feed lessons into the next plan). An arrow returns from Review to Plan, showing a repeating loop. The cycle improves performance because targets are measurable, causes are found and the next plan acts on them; it fails if reviews are skipped, data is poor or the review is used to blame staff.',
    caption: 'Plan-Do-Review: a repeating loop in which the lessons from each review feed the next plan.' },
  { name: '02-forecast-test', after: '## Worked example 1: testing a plan\'s cash-flow forecast', svg: forecast(),
    alt: 'Bar chart of closing cash balances for Juniper & Moss over four months. Planned: 3,500, 3,500, 5,000 and 8,500 pounds. With receipts 20 percent lower and payments unchanged: 2,300, 500, minus 200 and 500 pounds. The balance goes negative in month 3, so an overdraft should be arranged before opening.',
    caption: 'Juniper & Moss: planned closing balances against balances if receipts are 20% lower.' },
];
