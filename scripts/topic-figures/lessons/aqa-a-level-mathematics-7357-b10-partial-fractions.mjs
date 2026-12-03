// Figures for AQA A-level Mathematics 7357 B10, Partial fractions. Numbers are the lesson's own worked examples 3 and 4, the factor table and the identity example.
import { C, svg, panel, t, arrow } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'aqa-a-level-mathematics-7357-b10-partial-fractions';
const W = 900;
const fin = (h, n) => Math.ceil(h + n.height + 40);
const box = (x, y, w, h, lines, fill = C.tealLight, o = {}) =>
  rect(x, y, w, h, fill, C.panelEdge, 2.5, 12) +
  lines.map((s, i) => t(x + w / 2, y + h / 2 + 6 - ((lines.length - 1) * 13) + i * 26, s, { size: o.size || 19, weight: i === 0 ? 700 : 400, anchor: 'middle', fill: i === 0 ? C.ink : C.muted })).join('');

function identity() {
  const o = [];
  o.push(box(40, 100, 820, 80, ['(7x − 1)/((x + 1)(x − 2)) ≡ A/(x + 1) + B/(x − 2)', 'the symbol ≡ means equal for every allowed value of x'], C.cream, { size: 20 }));
  o.push(arrow(450, 184, 450, 226, { color: C.tealDark, marker: 'ahT' }));
  o.push(box(190, 230, 520, 60, ['7x − 1 ≡ A(x − 2) + B(x + 1)'], C.tealLight, { size: 21 }));
  o.push(t(450, 318, 'an identity between two polynomials: true for all x, even where the fractions are undefined', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(arrow(330, 330, 215, 372, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(570, 330, 685, 372, { color: C.tealDark, marker: 'ahT' }));
  o.push(box(40, 376, 380, 96, ['Method 1: substitute', 'use x = −1 and x = 2,', 'the values that make a factor zero'], C.tealLight, { size: 18 }));
  o.push(box(480, 376, 380, 96, ['Method 2: compare coefficients', 'the coefficient of each power of x', 'must match on both sides'], C.tealLight, { size: 18 }));
  const n = note(60, 510, 780, [
    'Because it is an identity, substituting the zero of a factor is legitimate.',
    'A denominator of degree n needs n unknown constants: a quick check that your form is complete.',
    ['Each partial fraction is proper, so over a linear factor the numerator is a constant.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(510, n), 'Why partial fractions work', o.join('\n'));
}

function patterns() {
  const o = [];
  const rows = [
    ['4x² − 9', '(2x − 3)(2x + 3)', 'difference of two squares'],
    ['x³ − 6x² + 9x', 'x(x − 3)²', 'after taking out x'],
    ['x³ − 4x', 'x(x − 2)(x + 2)', ''],
    ['2 − x − x²', '(1 − x)(2 + x)', 'leave (1 − x) as it is'],
    ['6x² + x − 2', '(2x − 1)(3x + 2)', ''],
  ];
  o.push(t(70, 120, 'Denominator', { size: 18, weight: 700, fill: C.muted }));
  o.push(t(450, 120, 'Factorised', { size: 18, weight: 700, fill: C.muted }));
  rows.forEach((r, i) => {
    const y = 136 + i * 66;
    o.push(rect(40, y, 340, 52, C.tealLight, C.panelEdge, 2.5, 10));
    o.push(t(210, y + 34, r[0], { size: 21, weight: 700, anchor: 'middle' }));
    o.push(arrow(384, y + 26, 436, y + 26, { color: C.tealDark, marker: 'ahT' }));
    o.push(rect(440, y, 420, 52, C.cream, C.panelEdge, 2.5, 10));
    o.push(t(650, y + (r[2] ? 26 : 34), r[1], { size: 21, weight: 700, anchor: 'middle' }));
    if (r[2]) o.push(t(650, y + 45, r[2], { size: 13, anchor: 'middle', fill: C.muted }));
  });
  const n = note(60, 490, 780, [
    'Many errors start with the factorising, so look for these patterns.',
    ['Always expand your factors again to check before going on.', { fill: C.tealDark }],
    'Not fully factorised: x³ − 4x left as x(x² − 4) is a common mistake.',
  ]);
  o.push(n.svg);
  return svg(W, fin(490, n), 'Factorising the denominator first', o.join('\n'));
}

function negative() {
  const o = [];
  o.push(t(450, 106, '(2x + 10)/((1 − x)(x + 2)(x + 3)) ≡ A/(1 − x) + B/(x + 2) + C/(x + 3)', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(450, 136, '2x + 10 ≡ A(x + 2)(x + 3) + B(1 − x)(x + 3) + C(1 − x)(x + 2)', { size: 17, anchor: 'middle', fill: C.muted }));
  const cols = [['x = 1', '12 = 12A', 'A = 1'], ['x = −2', '6 = B(3)(1)', 'B = 2'], ['x = −3', '4 = C(4)(−1)', 'C = −1']];
  cols.forEach((c, i) => {
    const x = 40 + i * 286;
    o.push(rect(x, 170, 268, 190, C.tealLight, C.panelEdge, 2.5, 12));
    o.push(t(x + 134, 208, 'substitute ' + c[0], { size: 19, weight: 700, anchor: 'middle' }));
    o.push(t(x + 134, 250, 'the other two terms vanish', { size: 13, anchor: 'middle', fill: C.muted }));
    o.push(t(x + 134, 280, c[1], { size: 21, anchor: 'middle' }));
    o.push(rect(x + 54, 304, 160, 40, C.mustard, C.ink, 2.5, 10));
    o.push(t(x + 134, 332, c[2], { size: 22, weight: 700, anchor: 'middle' }));
  });
  o.push(arrow(450, 364, 450, 398, { color: C.tealDark, marker: 'ahT' }));
  o.push(box(120, 402, 660, 60, ['1/(1 − x) + 2/(x + 2) − 1/(x + 3)'], C.cream, { size: 23 }));
  const n = note(60, 495, 780, [
    'Leave (1 − x) as it is and substitute x = 1, the value that makes it zero.',
    'Check with x = 0: 10/6 = 5/3, and 1 + 1 − 1/3 = 5/3.',
    ['1/(1 − x) can be written −1/(x − 1); keep the form the question uses.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(495, n), 'Substituting the zero of each factor', o.join('\n'));
}

function coefficients() {
  const o = [];
  o.push(t(450, 108, '(5x + 1)/(2x + 1)² ≡ A/(2x + 1) + B/(2x + 1)²', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(box(190, 130, 520, 60, ['5x + 1 ≡ A(2x + 1) + B'], C.cream, { size: 22 }));
  o.push(arrow(380, 194, 250, 232, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(520, 194, 650, 232, { color: C.tealDark, marker: 'ahT' }));
  o.push(box(40, 236, 400, 80, ['x coefficients', '5 = 2A, so A = 5/2'], C.tealLight, { size: 21 }));
  o.push(box(460, 236, 400, 80, ['constants', '1 = A + B, so B = −3/2'], C.tealLight, { size: 21 }));
  o.push(arrow(240, 320, 380, 358, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(660, 320, 520, 358, { color: C.tealDark, marker: 'ahT' }));
  o.push(box(110, 362, 680, 70, ['5/(2(2x + 1)) − 3/(2(2x + 1)²)'], C.mustard, { size: 23 }));
  const n = note(60, 470, 780, [
    'With one repeated factor only one value of x makes a bracket zero, so compare coefficients.',
    'The constants do not have to be integers: do not round them to look neater.',
    ['Check with a fresh value of x, or recombine over the common denominator.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(470, n), 'Comparing coefficients', o.join('\n'));
}

export const figures = [
  { name: '01-identity-and-methods', after: '## Why the method works', svg: identity(), alt: 'Identity (7x − 1)/((x + 1)(x − 2)) equals A/(x + 1) + B/(x − 2), leading to two methods: substituting values and comparing coefficients.', caption: 'Because partial fractions form an identity, you can substitute the zeros of the factors or compare coefficients.' },
  { name: '02-factorising-patterns', after: '## Step 1 done carefully: factorising the denominator', svg: patterns(), alt: 'Five denominators and their factorised forms, including a difference of two squares and a repeated factor.', caption: 'Factorise the denominator fully, then expand your factors to check before going on.' },
  { name: '03-substitute-zeros', after: '## Factors with a negative x term', svg: negative(), alt: 'Substituting x = 1, −2 and −3 into an identity to find A = 1, B = 2 and C = −1.', caption: 'Worked example 3: each substitution makes two terms vanish, leaving 1/(1 − x) + 2/(x + 2) − 1/(x + 3).' },
  { name: '04-compare-coefficients', after: '## When substitution is not enough: comparing coefficients', svg: coefficients(), alt: 'Comparing x coefficients and constants in 5x + 1 identical to A(2x + 1) + B to find A = 5/2 and B = −3/2.', caption: 'Worked example 4: comparing coefficients gives A = 5/2 and B = −3/2, which are not integers.' },
];
