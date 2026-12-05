// Figures for OCR A Level Business H431, Selection: Cardew Engineering short against full process.
import { C, svg, t, rect, fin, same } from './_ocr-bus-prodlc-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-selection';

function compare() {
  const screen = 120 * (10 / 60) * 25, test = 24 * 15, interv = 8 * 1.5 * 2 * 30, trial = 3 * 140;
  same(screen, 500, 'screen'); same(test, 360, 'test'); same(interv, 720, 'int'); same(trial, 420, 'trial');
  const full = screen + test + interv + trial, short = screen + interv;
  same(full, 2000, 'full'); same(short, 1220, 'short');
  const pa = 7500 * 0.25, pf = 7500 * 0.08;
  same(pa, 1875, 'pa'); same(pf, 600, 'pf');
  same(short + pa, 3095, 'ts'); same(full + pf, 2600, 'tf'); same(3095 - 2600, 495, 'net');
  same(full + 7500 * 0.18, 3350, '18');
  const f = (n) => '£' + n.toLocaleString('en-GB');
  const x0 = 60, sc = 700 / 3095;
  const bars = [
    ['Short process (screen and interview)', short, pa, '25% risk', `${f(500)} + ${f(720)}`],
    ['Full process (screen, test, interview, trial)', full, pf, '8% risk', `${f(500)} + ${f(360)} + ${f(720)} + ${f(420)}`],
  ];
  const o = [];
  bars.forEach(([n, a, b, risk, sumTxt], i) => {
    const y = 120 + i * 150;
    o.push(t(x0, y + 22, n, { size: 18, weight: 700 }));
    o.push(rect(x0, y + 36, a * sc, 48, C.tealDark, C.tealDark, 0, 0));
    o.push(t(x0 + a * sc / 2, y + 67, f(a), { size: 18, weight: 700, anchor: 'middle', fill: '#ffffff' }));
    o.push(rect(x0 + a * sc, y + 36, b * sc, 48, C.rust, C.rust, 0, 0));
    o.push(t(x0 + a * sc + b * sc / 2, y + 67, f(b), { size: 18, weight: 700, anchor: 'middle', fill: '#ffffff' }));
    o.push(t(x0 + (a + b) * sc + 14, y + 67, 'Total ' + f(a + b), { size: 19, weight: 700 }));
    o.push(t(x0, y + 110, `Process cost: ${sumTxt} = ${f(a)}`, { size: 15, fill: C.muted }));
    o.push(t(x0, y + 130, `Expected cost of a poor appointment: ${risk} × ${f(7500)} = ${f(b)}`, { size: 15, fill: C.muted }));
  });
  o.push(rect(60, 430, 24, 18, C.tealDark, C.tealDark, 0, 3)); o.push(t(92, 445, 'Cost of running the process', { size: 15 }));
  o.push(rect(380, 430, 24, 18, C.rust, C.rust, 0, 3)); o.push(t(412, 445, 'Expected cost of a poor appointment', { size: 15 }));
  return fin('Cardew Engineering: short against full process', o, 470, [
    'Net benefit of the full process = £3,095 − £2,600 = £495',
    'This relies on the estimates: at an 18% risk the full process would cost £3,350.',
  ]);
}

export const figures = [
  { name: '01-cardew-cost', after: '### Worked example 1: costs and the expected cost of a poor appointment', svg: compare(),
    alt: 'Stacked bar chart comparing two selection processes at Cardew Engineering. Short process: running cost 1,220 pounds plus expected cost of a poor appointment 1,875 pounds, total 3,095 pounds. Full process: running cost 2,000 pounds plus expected cost of a poor appointment 600 pounds, total 2,600 pounds. The full process has a net benefit of 495 pounds.',
    caption: 'Cardew Engineering: running cost plus expected cost of a poor appointment for a short and a full selection process.' },
];
