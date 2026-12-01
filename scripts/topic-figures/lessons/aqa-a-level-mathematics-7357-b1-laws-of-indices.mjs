// Figures for AQA A-level Mathematics 7357 B1, Laws of indices.
// Numbers are the lesson's own: 27^(2/3) = 9; WE2 (8x)^(2/3) x 4/sqrt(x) = 16x^(1/6); WE5 u^2 - 3u - 4 = 0; sqrt2 vs cuberoot3.
import { C, svg, panel, t, arrow } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'aqa-a-level-mathematics-7357-b1-laws-of-indices';
const W = 900;
const box = (x, y, w, h, lines, fill = C.tealLight, o = {}) =>
  rect(x, y, w, h, fill, C.panelEdge, 2.5, 12) +
  lines.map((s, i) => t(x + w / 2, y + h / 2 + 6 - ((lines.length - 1) * 13) + i * 26, s, { size: o.size || 19, weight: i === 0 ? 700 : 400, anchor: 'middle', fill: i === 0 ? C.ink : C.muted })).join('');

function meanings() {
  const o = [];
  const chips = [
    ['a⁰ = 1', 'aⁿ ÷ aⁿ = aⁿ⁻ⁿ = a⁰ = 1'],
    ['a⁻ⁿ = 1/aⁿ', 'aⁿ × a⁻ⁿ = a⁰ = 1'],
    ['a^(1/n) = ⁿ√a', 'n copies multiply to a¹ = a'],
    ['a^(m/n) = (ⁿ√a)ᵐ', '(a^(1/n))ᵐ, power of a power'],
  ];
  chips.forEach((c, i) => {
    const x = 30 + i * 213;
    o.push(rect(x, 100, 200, 100, C.tealLight, C.tealDark, 2.5, 12));
    o.push(t(x + 100, 138, c[0], { size: 20, weight: 700, anchor: 'middle' }));
    o.push(t(x + 100, 176, c[1], { size: 13, anchor: 'middle', fill: C.muted }));
  });
  o.push(t(450, 238, 'Worked case: 27^(2/3)', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(box(60, 330, 340, 70, ['Root first (easier)', '(³√27)² = 3² = 9'], C.cream));
  o.push(box(500, 330, 340, 70, ['Power first', '³√(27²) = ³√729 = 9'], C.cream));
  o.push(rect(385, 255, 130, 44, C.mustard, C.ink, 2.5, 10));
  o.push(t(450, 285, '27^(2/3)', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(arrow(430, 302, 290, 326, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(470, 302, 610, 326, { color: C.tealDark, marker: 'ahT' }));
  o.push(t(450, 436, 'Both routes give 9', { size: 21, weight: 700, anchor: 'middle', fill: C.rust }));
  const n = note(60, 470, 780, [
    'The meanings are chosen so that aᵐ × aⁿ = aᵐ⁺ⁿ keeps working.',
    ['a^(m/n) can be found as the root of the power or the power of the root.', { fill: C.tealDark }],
    'Textbooks state the laws for a > 0, since negative bases can give different answers.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(470 + n.height + 40), 'Why the index meanings hold', o.join('\n'));
}

function kxn() {
  const o = [];
  o.push(t(450, 108, 'Write (8x)^(2/3) × 4/√x in the form kxⁿ', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const rows = [
    ['(8x)^(2/3)', '= 8^(2/3) × x^(2/3) = 4x^(2/3)', 'split the bracket, 8^(2/3) = 4'],
    ['4x^(2/3) × 4', '= 16x^(2/3)', 'multiply the coefficients'],
    ['16x^(2/3) ÷ x^(1/2)', '= 16x^(2/3 − 1/2) = 16x^(1/6)', 'subtract indices'],
  ];
  rows.forEach((r, i) => {
    const y = 140 + i * 92;
    o.push(rect(40, y, 300, 62, C.tealLight, C.panelEdge, 2.5, 12));
    o.push(t(190, y + 40, r[0], { size: 21, weight: 700, anchor: 'middle' }));
    o.push(arrow(344, y + 31, 396, y + 31, { color: C.tealDark, marker: 'ahT' }));
    o.push(rect(400, y, 460, 62, C.cream, C.panelEdge, 2.5, 12));
    o.push(t(630, y + 29, r[1], { size: 20, weight: 700, anchor: 'middle' }));
    o.push(t(630, y + 51, r[2], { size: 14, anchor: 'middle', fill: C.muted }));
  });
  o.push(t(450, 436, 'k = 16 and n = 1/6', { size: 24, weight: 700, anchor: 'middle', fill: C.rust }));
  const n = note(60, 470, 780, [
    'Use a common denominator of 6 for the indices: 4/6 − 3/6 = 1/6.',
    ['A bracket raises everything inside it: (2x)⁻¹ = 1/(2x), but 2x⁻¹ = 2/x.', { fill: C.tealDark }],
    'The coefficient is not raised to the power: 3/(4x²) = (3/4)x⁻².',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(470 + n.height + 40), 'Writing an expression as kxⁿ', o.join('\n'));
}

function substitution() {
  const o = [];
  const x0 = 250, y0 = 250, u = 42, v = 20;
  const X = (a) => x0 + a * u, Y = (b) => y0 - b * v;
  o.push(arrow(X(-2.4), Y(0), X(5.6), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-7), X(0), Y(5), { w: 3 }));
  o.push(t(X(5.6), Y(0) + 32, 'u', { size: 19, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 12, Y(5) + 8, 'y', { size: 19, weight: 700 }));
  let d = '';
  for (let a = -1.6; a <= 4.61; a += 0.1) d += (d ? 'L' : 'M') + X(a).toFixed(1) + ',' + Y(a * a - 3 * a - 4).toFixed(1);
  o.push(`<path d="${d}" fill="none" stroke="${C.rust}" stroke-width="4"/>`);
  o.push(dot(X(-1), Y(0), C.mustard), dot(X(4), Y(0), C.mustard), dot(X(0), Y(-4), C.mustard, 7));
  o.push(t(X(-1) - 12, Y(0) - 14, 'u = −1', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(X(4) + 12, Y(0) - 14, 'u = 4', { size: 18, weight: 700 }));
  o.push(t(X(0) - 14, Y(-4) + 6, '−4', { size: 16, fill: C.muted, anchor: 'end' }));
  o.push(t(X(2.9), Y(5.6), 'y = u² − 3u − 4', { size: 18, weight: 700, fill: C.rust }));
  o.push(box(560, 130, 290, 70, ['x^(2/3) − 3x^(1/3) − 4 = 0', 'let u = x^(1/3)'], C.cream, { size: 17 }));
  o.push(arrow(705, 202, 705, 236, { color: C.tealDark, marker: 'ahT' }));
  o.push(box(560, 240, 290, 56, ['(u − 4)(u + 1) = 0']));
  o.push(box(560, 330, 135, 76, ['u = 4', 'x = 4³ = 64'], C.tealLight, { size: 17 }));
  o.push(box(715, 330, 135, 76, ['u = −1', 'x = (−1)³ = −1'], C.tealLight, { size: 17 }));
  o.push(arrow(690, 298, 628, 326, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(720, 298, 782, 326, { color: C.tealDark, marker: 'ahT' }));
  const n = note(60, 450, 780, [
    'If one index is double another, substitute for the smaller power.',
    ['Both x = 64 and x = −1 are valid: a cube root of a negative number is real.', { fill: C.tealDark }],
    'For x^(1/2) a negative u would be rejected, since a square root is never negative.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(450 + n.height + 40), 'A quadratic in a fractional power', o.join('\n'));
}

function compare() {
  const o = [];
  const base = 370, sc = 18;
  o.push(t(450, 108, 'Which is larger, √2 or ³√3? Raise both to the power 6', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(line(90, base, 810, base, C.ink, 3));
  const bars = [['√2 = 2^(1/2)', '(2^(1/2))⁶ = 2³ = 8', 8, C.teal, 220], ['³√3 = 3^(1/3)', '(3^(1/3))⁶ = 3² = 9', 9, C.mustard, 480]];
  bars.forEach(([lab, calc, v, col, x]) => {
    o.push(rect(x, base - v * sc, 150, v * sc, col, C.ink, 2.5, 4));
    o.push(t(x + 75, base - v * sc - 14, String(v), { size: 26, weight: 700, anchor: 'middle' }));
    o.push(t(x + 75, base + 32, lab, { size: 18, weight: 700, anchor: 'middle' }));
    o.push(t(x + 75, base + 58, calc, { size: 15, anchor: 'middle', fill: C.muted }));
  });
  o.push(t(450, 150, '9 > 8, so ³√3 is larger', { size: 22, weight: 700, anchor: 'middle', fill: C.rust }));
  const n = note(60, 470, 780, [
    'Raise both numbers to a power that clears every fractional index (here 6).',
    'Positive numbers keep their order when raised to the same positive power.',
    ['State that reason: it turns a calculation into an argument.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(470 + n.height + 40), 'Comparing sizes without a calculator', o.join('\n'));
}

export const figures = [
  { name: '01-index-meanings', after: '## Why the laws work', svg: meanings(), alt: 'Four index meanings with the reason for each, and 27 to the power 2/3 worked by root first and power first, both giving 9.', caption: 'The index meanings are chosen to keep aᵐ × aⁿ = aᵐ⁺ⁿ true, so 27^(2/3) = 9 whichever route you take.' },
  { name: '02-kxn-form', after: '## Skill 1: writing expressions in the form kxⁿ', svg: kxn(), alt: 'Three-step working turning (8x)^(2/3) times 4 over root x into 16 x to the power 1/6.', caption: 'Worked example 2: split the bracket, multiply coefficients, subtract indices, giving k = 16 and n = 1/6.' },
  { name: '03-fractional-power-quadratic', after: '## Skill 3: equations that are quadratics in a fractional power', svg: substitution(), alt: 'Graph of y = u squared minus 3u minus 4 crossing the u axis at u = −1 and u = 4, with the substitution steps giving x = 64 and x = −1.', caption: 'Substituting u = x^(1/3) turns the equation into a quadratic with roots u = 4 and u = −1, so x = 64 or x = −1.' },
  { name: '04-compare-roots', after: '## Skill 5: comparing sizes without a calculator', svg: compare(), alt: 'Bar chart showing the sixth powers of root 2 and cube root 3 as 8 and 9.', caption: 'Raising both numbers to the power 6 gives 8 and 9, so ³√3 is larger than √2.' },
];
