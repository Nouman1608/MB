// Figures for AQA A-level Mathematics 7357 B7, Graphs of functions. Numbers are the lesson's own worked examples 2, 3 and 5.
import { C, svg, panel, t, arrow } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'aqa-a-level-mathematics-7357-b7-graphs-of-functions';
const W = 900;
const fin = (h, n) => Math.ceil(h + n.height + 40);
const curve = (f, a, b, X, Y, col, step = 0.05, w = 4) => {
  let d = '';
  for (let x = a; x <= b + 1e-9; x += step) d += (d ? 'L' : 'M') + X(x).toFixed(1) + ',' + Y(f(x)).toFixed(1);
  return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"/>`;
};

let clipN = 0;
const clip = (x, y, w, h, inner) => { const id = 'cl' + (clipN++); return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };

function multiplicity() {
  const o = [];
  const panels = [
    ['(x − a)', 'Crosses the axis', 'sign changes', (x) => x, C.tealDark],
    ['(x − a)²', 'Touches and turns back', 'sign stays the same', (x) => x * x, C.rust],
    ['(x − a)³', 'Crosses, flattening', 'sign changes', (x) => x * x * x, C.olive],
  ];
  panels.forEach(([lab, beh, sign, f, col], i) => {
    const px = 30 + i * 290;
    o.push(rect(px, 100, 270, 330, '#ffffff', C.panelEdge, 2.5, 14));
    const cx = px + 135, cy = 290, u = 44;
    const X = (x) => cx + x * u;
    o.push(line(px + 20, cy, px + 250, cy, C.ink, 2.5));
    o.push(dot(cx, cy, C.mustard, 7));
    o.push(t(cx, cy + 28, 'x = a', { size: 14, anchor: 'middle', fill: C.muted }));
    const sc = i === 0 ? 40 : i === 1 ? 26 : 20;
    o.push(clip(px + 12, 170, 246, 190, curve(f, -2.8, 2.8, X, (y) => cy - y * sc, col)));
    o.push(t(px + 135, 142, lab, { size: 24, weight: 700, anchor: 'middle', fill: col }));
    o.push(t(px + 135, 380, beh, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(px + 135, 408, sign, { size: 15, anchor: 'middle', fill: C.muted }));
  });
  const n = note(60, 465, 780, [
    'An odd power of a factor crosses the axis; an even power touches it.',
    'Combine this with the end behaviour from the leading term.',
    ['A sketch needs intercepts as coordinates and asymptotes drawn dashed and labelled.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(465, n), 'What a repeated root does', o.join('\n'));
}

function cubic() {
  const o = [];
  const x0 = 360, y0 = 330, u = 90, v = 26;
  const X = (x) => x0 + x * u, Y = (y) => y0 - y * v;
  o.push(arrow(X(-3.3), Y(0), X(2.9), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-1.4), X(0), Y(10), { w: 3 }));
  o.push(t(X(2.9), Y(0) + 32, 'x', { size: 19, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 14, Y(10) + 8, 'y', { size: 19, weight: 700 }));
  o.push(clip(30, 100, 840, 310, curve((x) => 2 * (x + 2) * (x - 1) * (x - 1), -2.9, 2.3, X, Y, C.rust)));
  o.push(dot(X(-2), Y(0), C.mustard), dot(X(1), Y(0), C.mustard), dot(X(0), Y(4), C.mustard));
  o.push(t(X(-2) - 16, Y(0) + 34, '(−2, 0) crosses', { size: 17, weight: 700, anchor: 'end' }));
  o.push(t(X(1) - 30, Y(0) + 34, '(1, 0) touches', { size: 17, weight: 700, anchor: 'start' }));
  o.push(t(X(0) - 14, Y(4) - 10, '(0, 4)', { size: 17, weight: 700, anchor: 'end' }));
  o.push(t(50, 150, 'y = 2(x + 2)(x − 1)²', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(50, 176, '= 2x³ − 6x + 4', { size: 17, fill: C.muted }));
  const n = note(60, 440, 780, [
    'Crosses at −2 so (x + 2); touches at 1 so (x − 1)². Then y = a(x + 2)(x − 1)².',
    'At (0, 4): 4 = a(2)(1), so a = 2.',
    ['Forgetting the constant a, and assuming it is 1, is the commonest error.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(440, n), 'An equation from a sketch', o.join('\n'));
}

function moduli() {
  const o = [];
  const x0 = 485, y0 = 350, u = 70, v = 22;
  const X = (x) => x0 + x * u, Y = (y) => y0 - y * v;
  // shaded intervals where |x-3| < |2x+1|
  o.push(rect(X(-6), Y(11), X(-4) - X(-6), 11 * v, '#f2e7b8', 'none', 0));
  o.push(rect(X(2 / 3), Y(11), X(5.3) - X(2 / 3), 11 * v, '#f2e7b8', 'none', 0));
  o.push(arrow(X(-6.3), Y(0), X(5.6), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-0.5), X(0), Y(12.6), { w: 3 }));
  o.push(t(X(5.6), Y(0) + 32, 'x', { size: 19, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 14, Y(12.6) + 8, 'y', { size: 19, weight: 700 }));
  o.push(clip(30, 100, 840, 270, curve((x) => Math.abs(x - 3), -6, 5.2, X, Y, C.tealDark, 0.05) + curve((x) => Math.abs(2 * x + 1), -6, 5.2, X, Y, C.rust, 0.05)));
  o.push(dot(X(-4), Y(7), C.mustard), dot(X(2 / 3), Y(7 / 3), C.mustard));
  o.push(t(X(-4) + 14, Y(7) - 12, 'x = −4', { size: 17, weight: 700 }));
  o.push(dash(X(2 / 3), Y(7 / 3), X(2 / 3), Y(0), C.ink, 1.5));
  o.push(t(X(2 / 3), Y(0) + 32, 'x = 2/3', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(X(-3.4), Y(11), 'y = |2x + 1|', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(X(3.9), Y(3.2), 'y = |x − 3|', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(X(-5.9), Y(0) + 32, 'vertices (−1/2, 0) and (3, 0)', { size: 14, fill: C.muted }));
  o.push(rect(190, 396, 22, 22, '#f2e7b8', C.panelEdge, 2, 4));
  o.push(t(222, 414, '|x − 3| &lt; |2x + 1| for x &lt; −4 or x > 2/3', { size: 16, weight: 700 }));
  const n = note(60, 445, 780, [
    'Square both sides: (x − 3)² = (2x + 1)² gives 3x² + 10x − 8 = (3x − 2)(x + 4) = 0.',
    'Check: at x = 2/3 both sides equal 7/3; at x = −4 both sides equal 7.',
    ['Only square when both sides are moduli (or known to be non-negative).', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(445, n), 'A modulus on both sides', o.join('\n'));
}

function tangent() {
  const o = [];
  const x0 = 400, y0 = 390, u = 90, v = 32;
  const X = (x) => x0 + x * u, Y = (y) => y0 - y * v;
  o.push(arrow(X(-4.2), Y(0), X(3.4), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-1.4), X(0), Y(8.4), { w: 3 }));
  o.push(t(X(3.4), Y(0) + 32, 'x', { size: 19, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 14, Y(8.4) + 8, 'y', { size: 19, weight: 700 }));
  o.push(curve((x) => 4 / (x * x), -3.5, -0.71, X, Y, C.rust, 0.02));
  o.push(curve((x) => 4 / (x * x), 0.71, 3.3, X, Y, C.rust, 0.02));
  o.push(clip(30, 130, 840, 300, curve((x) => x + 3, -4, 3.3, X, Y, C.tealDark, 0.1)));
  o.push(dot(X(1), Y(4), C.mustard), dot(X(-2), Y(1), C.mustard));
  o.push(line(X(1) + 6, Y(4) + 8, X(1.75) - 6, Y(3.0) - 10, C.muted, 1.5));
  o.push(t(X(1.75), Y(3.0), '(1, 4): line crosses', { size: 17, weight: 700 }));
  o.push(line(X(-2) - 4, Y(1) - 10, X(-3.1), Y(3.0) + 8, C.muted, 1.5));
  o.push(t(X(-3.9), Y(3.0), '(−2, 1): line touches', { size: 17, weight: 700 }));
  o.push(t(X(1.2), Y(7.6), 'y = 4/x²', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(X(2.3), Y(6.9), 'y = x + 3', { size: 19, weight: 700, fill: C.tealDark }));
  const n = note(60, 450, 780, [
    '4 = x³ + 3x² gives x³ + 3x² − 4 = 0, which factorises as (x − 1)(x + 2)² = 0.',
    'The root x = 1 is single, so the line crosses; x = −2 is repeated, so the line touches.',
    ['The graphs meet at exactly two points and the line is a tangent at (−2, 1).', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(450, n), 'A repeated root means a tangent', o.join('\n'));
}

export const figures = [
  { name: '01-root-multiplicity', after: '## Polynomials: multiplicity of a root', svg: multiplicity(), alt: 'Three small graphs of a single, squared and cubed factor at a root: crossing, touching and crossing with a flat section.', caption: 'The power of a factor controls the behaviour at its root: odd powers cross the axis, even powers touch it.' },
  { name: '02-equation-from-sketch', after: '## Working backwards: an equation from a sketch', svg: cubic(), alt: 'Graph of y = 2(x + 2)(x − 1) squared crossing the x-axis at −2, touching it at 1 and meeting the y-axis at 4.', caption: 'Worked example 2: crossing at −2, touching at 1 and passing through (0, 4) gives y = 2(x + 2)(x − 1)² = 2x³ − 6x + 4.' },
  { name: '03-modulus-both-sides', after: '## Modulus of a linear function: both sides', svg: moduli(), alt: 'Graphs of y = |x − 3| and y = |2x + 1| meeting at x = −4 and x = 2/3, with the regions where the first is below the second shaded.', caption: 'The two V-shapes meet at x = −4 and x = 2/3, so |x − 3| < |2x + 1| for x < −4 or x > 2/3.' },
  { name: '04-tangent-repeated-root', after: '## Interpreting an algebraic solution graphically', svg: tangent(), alt: 'Graph of y = 4/x² and the line y = x + 3, crossing at (1, 4) and touching at (−2, 1).', caption: 'A repeated root of 4/x² = x + 3 at x = −2 means the line touches the curve at (−2, 1) instead of crossing it.' },
];
