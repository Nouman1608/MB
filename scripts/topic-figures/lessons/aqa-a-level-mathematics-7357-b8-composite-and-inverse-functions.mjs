// Figures for AQA A-level Mathematics 7357 B8, Composite and inverse functions.
// Numbers are the lesson's own: x^2 at x = 3 and -3; f(x) = 2x + 1, g(x) = x^3; f(x) = x^2 - 6x + 11, x >= 3; f(x) = (2x + 3)/(x - 2).
import { C, svg, panel, t, arrow } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'aqa-a-level-mathematics-7357-b8-composite-and-inverse-functions';
const W = 900;
const fin = (h, n) => Math.ceil(h + n.height + 40);
let clipN = 0;
const clip = (x, y, w, h, inner) => { const id = 'cl' + (clipN++); return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };
const curve = (f, a, b, X, Y, col, step = 0.02, w = 4) => {
  let d = '';
  for (let x = a; x <= b + 1e-9; x += step) { const y = f(x); if (Number.isFinite(y)) d += (d ? 'L' : 'M') + X(x).toFixed(1) + ',' + Y(y).toFixed(1); }
  return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"/>`;
};
const box = (x, y, w, h, lines, fill = C.tealLight, o = {}) =>
  rect(x, y, w, h, fill, C.panelEdge, 2.5, 12) +
  lines.map((s, i) => t(x + w / 2, y + h / 2 + 6 - ((lines.length - 1) * 13) + i * 26, s, { size: o.size || 19, weight: i === 0 ? 700 : 400, anchor: 'middle', fill: i === 0 ? C.ink : C.muted })).join('');

function oneOne() {
  const o = [];
  // left: many-one y = x^2
  o.push(rect(30, 100, 410, 340, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(rect(460, 100, 410, 340, '#ffffff', C.panelEdge, 2.5, 14));
  const ax = 235, ay = 380, u = 38, v = 17;
  const X = (x) => ax + x * u, Y = (y) => ay - y * v;
  o.push(arrow(X(-4.6), Y(0), X(4.6), Y(0), { w: 2.5 }));
  o.push(arrow(X(0), Y(-0.6), X(0), Y(12.2), { w: 2.5 }));
  o.push(clip(40, 150, 390, 260, curve((x) => x * x, -3.4, 3.4, X, Y, C.rust)));
  o.push(dash(X(-3.4), Y(9), X(3.4), Y(9), C.tealDark, 2.5));
  o.push(dot(X(-3), Y(9), C.mustard, 8), dot(X(3), Y(9), C.mustard, 8));
  o.push(t(X(-3) + 4, Y(9) - 34, 'x = −3', { size: 15, weight: 700, anchor: 'start' }));
  o.push(t(X(3) - 4, Y(9) - 34, 'x = 3', { size: 15, weight: 700, anchor: 'end' }));
  o.push(t(235, 136, 'Many-one: y = x²', { size: 21, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(235, 424, 'a horizontal line meets it twice: no inverse', { size: 15, anchor: 'middle', fill: C.muted }));
  // right: one-one y = 2x + 1
  const bx = 665, by = 330, bu = 34, bv = 22;
  const X2 = (x) => bx + x * bu, Y2 = (y) => by - y * bv;
  o.push(arrow(X2(-5), Y2(0), X2(5), Y2(0), { w: 2.5 }));
  o.push(arrow(X2(0), Y2(-3), X2(0), Y2(7.6), { w: 2.5 }));
  o.push(clip(470, 150, 390, 260, curve((x) => 2 * x + 1, -3.4, 3.4, X2, Y2, C.tealDark, 0.1)));
  o.push(dash(X2(-3.4), Y2(3), X2(3.4), Y2(3), C.ink, 2.5));
  o.push(dot(X2(1), Y2(3), C.mustard, 8));
  o.push(t(665, 136, 'One-one: y = 2x + 1', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(665, 424, 'a horizontal line meets it once: inverse exists', { size: 15, anchor: 'middle', fill: C.muted }));
  const n = note(60, 475, 780, [
    'An inverse exists only for a one-one function.',
    'Many-one: at least two inputs share an output, such as x² at x = 3 and x = −3.',
    ['A horizontal line that meets the curve more than once shows the function is many-one.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(475, n), 'One-one or many-one?', o.join('\n'));
}

function composite() {
  const o = [];
  o.push(t(450, 108, 'f(x) = 2x + 1 and g(x) = x³: find (gf)⁻¹(x)', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(40, 156, 'gf: f first, then g', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(box(40, 170, 120, 60, ['x'], C.cream, { size: 22 }));
  o.push(arrow(164, 200, 236, 200, { color: C.tealDark, marker: 'ahT' }));
  o.push(t(200, 188, 'f', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(box(240, 170, 170, 60, ['2x + 1'], C.tealLight, { size: 22 }));
  o.push(arrow(414, 200, 486, 200, { color: C.tealDark, marker: 'ahT' }));
  o.push(t(450, 188, 'g', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(box(490, 170, 200, 60, ['(2x + 1)³'], C.tealLight, { size: 22 }));
  o.push(t(710, 207, '= gf(x)', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(40, 306, 'Undo in reverse order: g⁻¹ first, then f⁻¹', { size: 17, weight: 700, fill: C.rust }));
  o.push(box(40, 320, 120, 60, ['x'], C.cream, { size: 22 }));
  o.push(arrow(164, 350, 236, 350, { color: C.rust, marker: 'ahR' }));
  o.push(t(200, 338, 'g⁻¹', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(box(240, 320, 170, 60, ['∛x'], C.sand, { size: 22 }));
  o.push(arrow(414, 350, 486, 350, { color: C.rust, marker: 'ahR' }));
  o.push(t(450, 338, 'f⁻¹', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(box(490, 320, 200, 60, ['(∛x − 1)/2'], C.sand, { size: 22 }));
  o.push(t(710, 357, '= (gf)⁻¹(x)', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(450, 432, '(gf)⁻¹(x) = f⁻¹(g⁻¹(x))', { size: 22, weight: 700, anchor: 'middle' }));
  const n = note(60, 462, 780, [
    'The order reverses, just as you take off shoes before socks.',
    'Check: y = (2x + 1)³ gives ∛y = 2x + 1, so x = (∛y − 1)/2.',
    ['(gf)⁻¹ is f⁻¹g⁻¹, not g⁻¹f⁻¹.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(462, n), 'The inverse of a composite', o.join('\n'));
}

function meets() {
  const o = [];
  const x0 = 80, y0 = 480, u = 44;
  const X = (x) => x0 + x * u, Y = (y) => y0 - y * u;
  const lim = 8.2;
  o.push(arrow(X(-0.4), Y(0), X(8.6), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-0.4), X(0), Y(8.6), { w: 3 }));
  o.push(t(X(8.6), Y(0) + 32, 'x', { size: 19, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 14, Y(8.6) + 8, 'y', { size: 19, weight: 700 }));
  o.push(dash(X(0), Y(0), X(8.2), Y(8.2), C.muted, 2));
  o.push(t(X(8.2) + 4, Y(8.2) + 6, 'y = x', { size: 17, weight: 700, fill: C.muted }));
  o.push(clip(X(0), Y(lim), X(lim) - X(0), Y(0) - Y(lim),
    curve((x) => x * x - 6 * x + 11, 3, 6, X, Y, C.rust) + curve((x) => 3 + Math.sqrt(x - 2), 2, 8.2, X, Y, C.tealDark)));
  o.push(dot(X(3), Y(2), C.mustard, 8), dot(X(2), Y(3), C.mustard, 8));
  const m = (7 + Math.sqrt(5)) / 2;
  o.push(dot(X(m), Y(m), C.mustard, 10));
  o.push(t(X(3) + 14, Y(2) + 28, '(3, 2)', { size: 16, weight: 700 }));
  o.push(t(X(2) - 12, Y(3) - 12, '(2, 3)', { size: 16, weight: 700, anchor: 'end' }));
  o.push(t(X(4.9), Y(7.4), 'y = f(x)', { size: 19, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(X(5.9), Y(4.2), 'y = f⁻¹(x)', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(rect(500, 140, 360, 220, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(520, 176, 'f(x) = x² − 6x + 11, x ≥ 3', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(520, 204, '= (x − 3)² + 2, range f(x) ≥ 2', { size: 16, fill: C.muted }));
  o.push(t(520, 242, 'f⁻¹(x) = 3 + √(x − 2), x ≥ 2', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(520, 282, 'f is increasing, so solve f(x) = x:', { size: 16 }));
  o.push(t(520, 308, 'x² − 7x + 11 = 0, x = (7 ± √5)/2', { size: 16 }));
  o.push(t(520, 338, 'keep x ≥ 3: ((7 + √5)/2, (7 + √5)/2)', { size: 16, weight: 700 }));
  const n = note(60, 530, 780, [
    'The graph of f⁻¹ is the reflection of f in y = x; (a, b) on f becomes (b, a) on f⁻¹.',
    'For an increasing function the graphs can only meet on y = x.',
    ['(7 − √5)/2 ≈ 2.38 is rejected as it is below 3; (7 + √5)/2 ≈ 4.62 is kept.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(530, n), 'Where a function meets its inverse', o.join('\n'));
}

function selfInverse() {
  const o = [];
  const x0 = 200, y0 = 380, u = 26;
  const X = (x) => x0 + x * u, Y = (y) => y0 - y * u;
  const lo = -4, hi = 10;
  o.push(rect(X(lo), Y(hi), (hi - lo) * u, (hi - lo) * u, '#ffffff', C.panelEdge, 2, 6));
  o.push(arrow(X(lo), Y(0), X(hi) + 14, Y(0), { w: 2.5 }));
  o.push(arrow(X(0), Y(lo), X(0), Y(hi) - 14, { w: 2.5 }));
  o.push(t(X(hi) + 14, Y(0) + 26, 'x', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 12, Y(hi) - 16, 'y', { size: 18, weight: 700 }));
  o.push(dash(X(lo), Y(lo), X(hi), Y(hi), C.muted, 2));
  o.push(dash(X(2), Y(lo), X(2), Y(hi), C.olive, 2.5));
  o.push(dash(X(lo), Y(2), X(hi), Y(2), C.olive, 2.5));
  o.push(clip(X(lo), Y(hi), (hi - lo) * u, (hi - lo) * u,
    curve((x) => (2 * x + 3) / (x - 2), 2.25, hi, X, Y, C.rust, 0.02) + curve((x) => (2 * x + 3) / (x - 2), lo, 1.75, X, Y, C.rust, 0.02)));
  o.push(t(X(2) - 8, Y(hi) + 22, 'x = 2', { size: 16, weight: 700, fill: C.olive, anchor: 'end' }));
  o.push(t(X(hi) - 6, Y(2) - 8, 'y = 2', { size: 16, weight: 700, fill: C.olive, anchor: 'end' }));
  o.push(t(X(8.2), Y(8.2) + 22, 'y = x', { size: 16, weight: 700, fill: C.muted }));
  o.push(rect(560, 130, 300, 290, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(580, 168, 'f(x) = (2x + 3)/(x − 2), x ≠ 2', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(580, 206, 'Make x the subject:', { size: 16 }));
  o.push(t(580, 234, 'y(x − 2) = 2x + 3', { size: 16, fill: C.muted }));
  o.push(t(580, 262, 'x(y − 2) = 2y + 3', { size: 16, fill: C.muted }));
  o.push(t(580, 290, 'x = (2y + 3)/(y − 2)', { size: 16, fill: C.muted }));
  o.push(t(580, 330, 'So f⁻¹(x) = f(x).', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(580, 366, 'Asymptotes x = 2 and y = 2', { size: 15 }));
  o.push(t(580, 390, 'swap under reflection in y = x.', { size: 15 }));
  const n = note(60, 520, 780, [
    'A self-inverse function equals its own inverse, so ff(x) = x.',
    'Its graph is symmetric in the line y = x.',
    ['Other examples to recognise: f(x) = k/x and f(x) = c − x.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(520, n), 'A self-inverse function', o.join('\n'));
}

export const figures = [
  { name: '01-one-one-many-one', after: '## The language you need', svg: oneOne(), alt: 'Two graphs: y = x squared, where a horizontal line meets the curve twice, and y = 2x + 1, where it meets once.', caption: 'Only a one-one function has an inverse: a horizontal line meets a many-one graph such as y = x² more than once.' },
  { name: '02-inverse-of-composite', after: '## The inverse of a composite', svg: composite(), alt: 'Flow diagram showing gf as f then g, and the inverse undoing g first then f, for f(x) = 2x + 1 and g(x) = x cubed.', caption: 'To undo gf, undo g first and then f: (gf)⁻¹(x) = f⁻¹(g⁻¹(x)) = (∛x − 1)/2 in worked example 5.' },
  { name: '03-f-meets-inverse', after: '## Inverse graphs: where f meets f⁻¹', svg: meets(), alt: 'Graph of f(x) = x squared − 6x + 11 for x at least 3, its inverse, and the line y = x, with the graphs meeting once on y = x.', caption: 'f and f⁻¹ are reflections in y = x; because f is increasing they meet only on that line, at ((7 + √5)/2, (7 + √5)/2).' },
  { name: '04-self-inverse', after: '## Self-inverse functions', svg: selfInverse(), alt: 'Graph of f(x) = (2x + 3)/(x − 2) with asymptotes x = 2 and y = 2 and the line y = x, showing the curve is symmetric in y = x.', caption: 'f(x) = (2x + 3)/(x − 2) is self-inverse, so its graph is symmetric in y = x and its asymptotes swap under reflection.' },
];
