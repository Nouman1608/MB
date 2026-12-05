// Figures for OCR A Level Business H431, Risk and uncertainty: Ashcombe Print expected value and worst case.
import { C, svg, t, rect, line, dot, fin, same } from './_ocr-bus-prodlc-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-risk-and-uncertainty';

function chart() {
  // Lesson outcomes, used only to check the values printed in the notes.
  const evA = 0.5 * 70000 + 0.5 * 50000, evB = 0.4 * 200000 + 0.4 * -10000 + 0.2 * -20000;
  same(evA, 60000, 'evA'); same(evB, 72000, 'evB'); same(0.4 + 0.2, 0.6, 'pLoss');
  const x0 = 110, sc = 640 / 100000, zero = x0 + 20000 * sc; // axis from -20k to +80k
  const X = (v) => zero + v * sc;
  const o = [];
  const rows = [
    ['Option A: new digital press for existing customers', 'Worst case +£50,000; expected value £60,000; cannot make a loss on these figures', 50000, evA],
    ['Option B: packaging printing for a new market', 'Worst case −£20,000; expected value £72,000; 60% chance of a loss', -20000, evB],
  ];
  const zh = 96;
  rows.forEach(([n, d, worst, ev], i) => {
    const r = 112 + i * 200;
    o.push(t(x0, r + 22, n, { size: 18, weight: 700 }));
    o.push(t(x0, r + 48, d, { size: 15, fill: C.muted }));
    const zt = r + 62, y = zt + 58;
    o.push(rect(x0, zt, 20000 * sc, zh, '#f3d9c8', '#f3d9c8', 0, 0));
    o.push(rect(zero, zt, 80000 * sc, zh, '#e6efd9', '#e6efd9', 0, 0));
    o.push(line(zero, zt, zero, zt + zh, C.ink, 3));
    if (i === 0) { o.push(t(x0 + 8, zt + 22, 'Loss', { size: 15, weight: 700, fill: C.rust })); o.push(t(zero + 8, zt + 22, 'Gain', { size: 15, weight: 700, fill: C.tealDark })); }
    o.push(line(X(Math.min(worst, ev)), y, X(Math.max(worst, ev)), y, C.muted, 5));
    o.push(dot(X(worst), y, '#ffffff', 11));
    o.push(dot(X(ev), y, C.mustard, 11));
    o.push(t(X(worst) + (i === 0 ? 8 : 4), y - 20, 'Worst case', { size: 14, weight: 700, anchor: i === 0 ? 'end' : 'start' }));
    o.push(t(X(ev) - 8, y - 20, 'EV', { size: 14, weight: 700, anchor: 'start' }));
  });
  const ay = 112 + 200 + 62 + zh + 22;
  [-20000, 0, 20000, 40000, 60000, 80000].forEach((v) => o.push(t(X(v), ay, (v < 0 ? '−' : '') + '£' + Math.abs(v / 1000) + 'k', { size: 15, anchor: 'middle', fill: C.muted })));
  o.push(t(x0 + 320, ay + 30, 'Net gain over three years', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(dot(112, ay + 62, '#ffffff', 9)); o.push(t(130, ay + 68, 'Worst case', { size: 15 }));
  o.push(dot(262, ay + 62, C.mustard, 9)); o.push(t(280, ay + 68, 'EV = expected value', { size: 15 }));
  return fin('Ashcombe Print: same average, different risk', o, ay + 96, [
    'B has the higher reward (EV £72,000 against £60,000) and the higher risk.',
    'The choice depends on reserves, objectives and how reliable B’s probabilities are.',
  ]);
}

export const figures = [
  { name: '01-ashcombe-ev', after: '### Worked example 1: same average, different risk', svg: chart(),
    alt: 'Chart comparing two options for Ashcombe Print on a scale of net gain from minus 20,000 pounds to plus 80,000 pounds. Option A has expected value 60,000 pounds and a worst case of a gain of 50,000 pounds, so it cannot make a loss. Option B has a higher expected value of 72,000 pounds but a 60 percent chance of a loss and a worst case of minus 20,000 pounds.',
    caption: 'Ashcombe Print: option B has the higher expected value and the higher risk; option A cannot make a loss on these figures.' },
];
