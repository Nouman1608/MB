// Figures for AQA A-level Mathematics 7357 B2, Surds. Numbers are the lesson's own worked examples 1, 3, 4 and 6.
import { C, svg, panel, t, arrow } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'aqa-a-level-mathematics-7357-b2-surds';
const W = 900;
const box = (x, y, w, h, lines, fill = C.tealLight, o = {}) =>
  rect(x, y, w, h, fill, C.panelEdge, 2.5, 12) +
  lines.map((s, i) => t(x + w / 2, y + h / 2 + 6 - ((lines.length - 1) * 13) + i * 26, s, { size: o.size || 19, weight: i === 0 ? 700 : 400, anchor: 'middle', fill: i === 0 ? C.ink : C.muted })).join('');
const fin = (h, n) => Math.ceil(h + n.height + 40);

function compare() {
  const o = [];
  o.push(t(450, 108, 'Which is larger, 3√5 or 4√3?', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(box(60, 140, 360, 100, ['3√5', '= √(9 × 5) = √45'], C.tealLight, { size: 22 }));
  o.push(box(480, 140, 360, 100, ['4√3', '= √(16 × 3) = √48'], C.cream, { size: 22 }));
  o.push(t(240, 275, 'k√n = √(k²n): move k inside', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(660, 275, 'k√n = √(k²n): move k inside', { size: 15, anchor: 'middle', fill: C.muted }));
  // number line of the numbers under the root
  o.push(arrow(100, 380, 800, 380, { w: 3 }));
  o.push(t(800, 416, 'number under the root', { size: 15, anchor: 'end', fill: C.muted }));
  o.push(line(300, 368, 300, 392, C.tealDark, 4));
  o.push(line(540, 368, 540, 392, C.olive, 4));
  o.push(t(300, 350, '45', { size: 24, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(540, 350, '48', { size: 24, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(300, 420, '3√5', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(540, 420, '4√3', { size: 18, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(450, 468, '48 > 45, so 4√3 is larger', { size: 23, weight: 700, anchor: 'middle', fill: C.rust }));
  const n = note(60, 500, 780, [
    'Move every coefficient back inside the root and compare the numbers under the roots.',
    ['Write each comparison step, such as √45 against √48, when told “without a calculator”.', { fill: C.tealDark }],
    'Unlike surds cannot be added: √3 + √5 is not √8.',
  ]);
  o.push(n.svg);
  return svg(W, fin(500, n), 'Comparing surds without a calculator', o.join('\n'));
}

function conjugate() {
  const o = [];
  o.push(t(450, 108, 'Simplify (√6 + √2)/(√6 − √2) in the form p + √q', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(box(250, 130, 400, 56, ['Multiply top and bottom by (√6 + √2)'], C.cream, { size: 18 }));
  o.push(arrow(350, 190, 240, 232, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(550, 190, 660, 232, { color: C.tealDark, marker: 'ahT' }));
  o.push(box(40, 236, 400, 110, ['Numerator', '(√6 + √2)² = 6 + 2√12 + 2', '= 8 + 4√3   (√12 = 2√3)'], C.tealLight, { size: 18 }));
  o.push(box(460, 236, 400, 110, ['Denominator', '(√6 − √2)(√6 + √2) = 6 − 2', '= 4'], C.tealLight, { size: 18 }));
  o.push(arrow(240, 350, 400, 388, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(660, 350, 500, 388, { color: C.tealDark, marker: 'ahT' }));
  o.push(box(250, 392, 400, 70, ['(8 + 4√3)/4', '= 2 + √3'], C.mustard, { size: 22 }));
  const n = note(60, 495, 780, [
    'The conjugate of √a + √b is √a − √b, and their product is a − b.',
    'When one term has a coefficient, square it too: (2√3)² − (√2)² = 12 − 2 = 10.',
    ['Simplify every surd in the working, such as √12, before the last step.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(495, n), 'Rationalising a denominator with two surds', o.join('\n'));
}

function equate() {
  const o = [];
  o.push(t(450, 108, 'Find integers a and b with (a + b√3)² = 28 − 10√3', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(box(230, 130, 440, 60, ['(a + b√3)² = a² + 2ab√3 + 3b²'], C.cream, { size: 21 }));
  o.push(arrow(380, 194, 250, 232, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(520, 194, 650, 232, { color: C.tealDark, marker: 'ahT' }));
  o.push(box(40, 236, 400, 90, ['Rational parts', 'a² + 3b² = 28'], C.tealLight, { size: 21 }));
  o.push(box(460, 236, 400, 90, ['Surd parts', '2ab = −10, so ab = −5'], C.tealLight, { size: 21 }));
  o.push(arrow(240, 330, 380, 366, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(660, 330, 520, 366, { color: C.tealDark, marker: 'ahT' }));
  o.push(box(150, 370, 600, 90, ['a = 5, b = −1 gives 25 + 3 = 28', 'so √(28 − 10√3) = 5 − √3'], C.mustard, { size: 21 }));
  const n = note(60, 495, 780, [
    'If a, b, c, d are rational and a + b√2 = c + d√2, then a = c and b = d.',
    ['5 − √3 is positive, so it is the principal square root; −5 + √3 is negative.', { fill: C.tealDark }],
    'Saying why you choose the positive one earns the final mark in a “show that”.',
  ]);
  o.push(n.svg);
  return svg(W, fin(495, n), 'Equating rational and irrational parts', o.join('\n'));
}

function rectangle() {
  const o = [];
  const x0 = 230, y0 = 200, w = 340, h = 110;
  o.push(rect(x0, y0, w, h, C.tealLight, C.tealDark, 3.5, 4));
  o.push(dash(x0, y0 + h, x0 + w, y0, C.rust, 3.5));
  o.push(t(x0 + w / 2, y0 + h + 36, '(2 + √3) cm', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(x0 - 16, y0 + h / 2 + 7, '(2 − √3) cm', { size: 21, weight: 700, anchor: 'end', fill: C.olive }));
  o.push(t(x0 + w / 2, y0 + h + 76, 'diagonal = √14 cm (not to scale)', { size: 18, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(box(620, 150, 240, 100, ['Area', '(2 + √3)(2 − √3)', '= 4 − 3 = 1 cm²'], C.cream, { size: 17 }));
  o.push(box(620, 270, 240, 130, ['Diagonal²', '(7 + 4√3) + (7 − 4√3)', '= 14', 'diagonal = √14 cm'], C.cream, { size: 17 }));
  const n = note(60, 480, 780, [
    'Find the exact area and exact diagonal of a rectangle with conjugate side lengths.',
    'The surd terms cancel in both results.',
    ['An untidy result is a sign to check your expansion.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(480, n), 'Exact lengths with conjugate surds', o.join('\n'));
}

export const figures = [
  { name: '01-compare-surds', after: '## Comparing surds without a calculator', svg: compare(), alt: 'Number line showing 3 root 5 written as root 45 and 4 root 3 written as root 48, so 4 root 3 is larger.', caption: 'Moving coefficients inside the root turns 3√5 and 4√3 into √45 and √48, so 4√3 is larger.' },
  { name: '02-two-surd-denominator', after: '## Denominators with two surds', svg: conjugate(), alt: 'Working that multiplies top and bottom of (root 6 + root 2)/(root 6 − root 2) by the conjugate to get 2 + root 3.', caption: 'Multiplying by the conjugate gives a numerator of 8 + 4√3 over a denominator of 4, so the result is 2 + √3.' },
  { name: '03-equate-parts', after: '## Equating rational and irrational parts', svg: equate(), alt: 'Flow showing (a + b root 3) squared expanded, rational and surd parts equated, giving a = 5 and b = −1.', caption: 'Equating rational and surd parts gives a = 5 and b = −1, so √(28 − 10√3) = 5 − √3.' },
  { name: '04-rectangle-context', after: '## Surds in context', svg: rectangle(), alt: 'Rectangle with sides 2 + root 3 and 2 − root 3 centimetres and its diagonal, with area 1 square centimetre and diagonal root 14 centimetres.', caption: 'A rectangle with conjugate sides has area 1 cm² and diagonal √14 cm, both found exactly.' },
];
