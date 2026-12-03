// Figure for Cambridge A Level Mathematics 9709, 5.4 Discrete random variables: translating inequality words into X values (the notes' table).
import { svg, panel, t, C } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { W } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-discrete-random-variables';

function inequalities() {
  // [words, symbols, included values (0..7), calculation, test]
  const rows = [
    ['at most 3', 'X ≤ 3', (x) => x <= 3, 'P(0) + P(1) + P(2) + P(3)'],
    ['fewer than 3', 'X ≤ 2', (x) => x <= 2, 'P(0) + P(1) + P(2)'],
    ['at least 3', 'X ≥ 3', (x) => x >= 3, '1 − P(X ≤ 2)'],
    ['more than 3', 'X ≥ 4', (x) => x >= 4, '1 − P(X ≤ 3)'],
    ['between 3 and 6 inclusive', '3 ≤ X ≤ 6', (x) => x >= 3 && x <= 6, 'P(3) + P(4) + P(5) + P(6)'],
  ];
  // consistency check of the complement rules over 0..40
  for (let x = 0; x <= 40; x++) {
    if ((x >= 3) === (x <= 2)) throw new Error('at least 3 must be the complement of X <= 2');
    if ((x >= 4) === (x <= 3)) throw new Error('more than 3 must be the complement of X <= 3');
  }
  const o = [];
  const x0 = 300, step = 36, y0 = 190, rh = 74;
  o.push(t(60, 150, 'Words', { size: 16, weight: 700, fill: C.muted }));
  o.push(t(x0 + 3.5 * step, 128, 'values of X', { size: 16, weight: 700, fill: C.muted, anchor: 'middle' }));
  o.push(t(662, 150, 'Calculation', { size: 16, weight: 700, fill: C.muted }));
  for (let x = 0; x <= 7; x++) o.push(t(x0 + x * step, 154, String(x), { size: 15, weight: 700, anchor: 'middle', fill: C.muted }));
  rows.forEach(([words, sym, inc, calc], i) => {
    const y = y0 + i * rh;
    o.push(rect(40, y - 8, 820, rh - 12, '#ffffff', C.panelEdge, 2, 12));
    o.push(t(60, y + 22, words, { size: 18, weight: 700 }));
    o.push(t(60, y + 46, sym, { size: 17, fill: C.tealDark, weight: 700 }));
    for (let x = 0; x <= 7; x++) {
      const on = inc(x);
      o.push(`<circle cx="${x0 + x * step}" cy="${y + 28}" r="13" fill="${on ? C.mustard : '#eef3f2'}" stroke="${on ? C.ink : C.panelEdge}" stroke-width="${on ? 2.5 : 2}"/>`);
    }
    o.push(t(x0 + 7 * step + 26, y + 36, '…', { size: 22, weight: 700, fill: inc(8) ? C.ink : C.panelEdge }));
    o.push(t(662, y + 34, calc, { size: 17, weight: 700, fill: C.blue }));
  });
  const yb = y0 + rows.length * rh;
  o.push(t(450, yb + 22, 'Geometric shortcut: P(a ≤ X ≤ b) = q^(a − 1) − q^b', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(450, yb + 50, 'Gold dots are the values of X that count; "at least" and "more than" use the complement.', { size: 15, anchor: 'middle', fill: C.muted }));
  return svg(W, yb + 76, 'Translating inequality words into values of X', o.join('\n'));
}

export const figures = [
  { name: '01-inequality-translation', after: '## Building a distribution table', svg: inequalities(),
    alt: 'A table of five phrases with the values of X they include and how to calculate them. At most 3 is X up to 3: P(0) + P(1) + P(2) + P(3). Fewer than 3 is X up to 2. At least 3 is X from 3: 1 minus P(X up to 2). More than 3 is X from 4: 1 minus P(X up to 3). Between 3 and 6 inclusive: P(3) + P(4) + P(5) + P(6).',
    caption: 'Turn each phrase into values of X first, then add or use the complement.' },
];
