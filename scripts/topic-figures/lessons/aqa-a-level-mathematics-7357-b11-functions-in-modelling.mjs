// Figures for AQA A-level Mathematics 7357 B11, Functions in modelling. Numbers are the lesson's own worked examples 1 to 4.
import { C, svg, panel, t, arrow } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'aqa-a-level-mathematics-7357-b11-functions-in-modelling';
const W = 900;
const fin = (h, n) => Math.ceil(h + n.height + 40);
let clipN = 0;
const clip = (x, y, w, h, inner) => { const id = 'cl' + (clipN++); return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };
const curve = (f, a, b, X, Y, col, step = 0.02, w = 4, dashed = '') => {
  let d = '';
  for (let x = a; x <= b + 1e-9; x += step) { const y = f(x); if (Number.isFinite(y)) d += (d ? 'L' : 'M') + X(x).toFixed(1) + ',' + Y(y).toFixed(1); }
  return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"${dashed ? ` stroke-dasharray="${dashed}"` : ''}/>`;
};
const tick = (x, y, s, o = {}) => t(x, y, s, { size: 14, fill: C.muted, anchor: 'middle', ...o });

function sunflower() {
  const o = [];
  const x0 = 100, y0 = 400, u = 62, v = 10; // h from 0..22
  const X = (x) => x0 + x * u, Y = (y) => y0 - y * v;
  const f = (x) => 2 + 8.1 * x - x * x;
  o.push(rect(X(0), 135, X(4) - X(0), y0 - 135, '#dce9e7', 'none', 0));
  o.push(arrow(X(-0.3), Y(0), X(9.2), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-1.5), X(0), Y(22), { w: 3 }));
  o.push(t(X(9.2), Y(0) + 46, 't (weeks)', { size: 17, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 12, Y(22) + 4, 'h (decimetres)', { size: 17, weight: 700 }));
  for (let i = 1; i <= 8; i++) o.push(tick(X(i), Y(0) + 22, String(i)));
  o.push(curve(f, 0, 4, X, Y, C.rust));
  o.push(clip(X(0), 100, X(9.2) - X(0), y0 - 100 + 12, curve(f, 4, 8.3, X, Y, C.rust, 0.02, 4, '9 7')));
  [[0, 2.0], [1, 9.1], [2, 14.2], [3, 17.3], [4, 18.4]].forEach(([a, b]) => o.push(dot(X(a), Y(b), C.mustard, 8)));
  o.push(t(X(0.4), 158, 'valid roughly for 0 ≤ t ≤ 4', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(t(X(6.6), Y(19.5), 'h = 2 + 8.1t − t²', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(X(6.6), Y(19.5) + 26, 'maximum at t = 4.05', { size: 15, fill: C.muted }));
  o.push(t(X(6.6), Y(19.5) + 48, 'zero again at about t = 8.3', { size: 15, fill: C.muted }));
  o.push(t(X(4.3), Y(5.5), 'the plant would shrink:', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(X(4.3), Y(5.5) + 20, 'not realistic', { size: 15, weight: 700, fill: C.rust }));
  const n = note(60, 462, 780, [
    'First differences 7.1, 5.1, 3.1, 1.1; second differences all −2.0, so a quadratic fits exactly.',
    'The fit is exact, but the model fails outside the data range.',
    ['Refine with a function that levels off, or a piecewise model that stays constant once growth stops.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(462, n), 'A perfect fit is not a perfect model', o.join('\n'));
}

function cost() {
  const o = [];
  const x0 = 110, y0 = 400, u = 3.5, v = 17; // n 0..200, C 0..17
  const X = (x) => x0 + x * u, Y = (y) => y0 - y * v;
  o.push(arrow(X(-4), Y(0), X(215), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-0.6), X(0), Y(18), { w: 3 }));
  o.push(t(X(215), Y(0) - 14, 'n (items)', { size: 17, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 12, Y(18) + 4, 'C (£ per item)', { size: 17, weight: 700 }));
  [10, 50, 100, 150, 200].forEach((i) => o.push(tick(X(i), Y(0) + 22, String(i))));
  o.push(dash(X(0), Y(4), X(205), Y(4), C.olive, 2.5));
  o.push(t(X(205), Y(4) + 22, 'C approaches £4', { size: 15, weight: 700, fill: C.olive, anchor: 'end' }));
  o.push(clip(X(0), 110, X(210) - X(0), y0 - 108, curve((n) => 4 + 100 / n, 5.8, 205, X, Y, C.rust, 0.5)));
  o.push(dot(X(10), Y(14), C.mustard, 9), dot(X(50), Y(6), C.mustard, 9), dot(X(200), Y(4.5), C.mustard, 9));
  o.push(t(X(10) + 14, Y(14) - 8, '(10, £14)', { size: 16, weight: 700 }));
  o.push(t(X(50) + 12, Y(6) - 14, '(50, £6)', { size: 16, weight: 700 }));
  o.push(t(X(200) - 6, Y(4.5) - 16, '(200, £4.50)', { size: 16, weight: 700, anchor: 'end' }));
  o.push(rect(470, 130, 390, 110, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(490, 164, 'C = 4 + 100/n', { size: 22, weight: 700, fill: C.rust }));
  o.push(t(490, 196, 'nC = 4n + 100', { size: 17 }));
  o.push(t(490, 224, 'fixed cost £100 plus £4 for each item', { size: 16, fill: C.tealDark, weight: 700 }));
  const n = note(60, 450, 780, [
    'Simultaneous equations: a + b/10 = 14 and a + b/50 = 6 give b = 100 and a = 4.',
    'It assumes the cost of each extra item never changes: no bulk discounts or overtime.',
    ['Refine by letting the cost per item fall beyond a certain order size.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(450, n), 'Fitting C = a + b/n to two data points', o.join('\n'));
}

function twoModels() {
  const o = [];
  const x0 = 110, y0 = 410, u = 33, v = 1.15; // x 0..20, P 50..310 (offset)
  const X = (x) => x0 + x * u, Y = (p) => y0 - (p - 40) * v;
  o.push(rect(X(0), 120, X(6) - X(0), y0 - 120, '#dce9e7', 'none', 0));
  o.push(arrow(X(-0.4), Y(40), X(21), Y(40), { w: 3 }));
  o.push(arrow(X(0), Y(40) + 12, X(0), Y(325), { w: 3 }));
  o.push(t(X(21), Y(40) - 14, 'x (years)', { size: 17, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 12, Y(325) + 6, 'P (hundreds)', { size: 17, weight: 700 }));
  [2, 4, 6, 10, 15, 20].forEach((i) => o.push(tick(X(i), Y(40) + 22, String(i))));
  o.push(curve((x) => 50 + 6 * x, 0, 20, X, Y, C.tealDark, 0.1));
  o.push(curve((x) => 50 + 3 * x + 0.5 * x * x, 0, 20, X, Y, C.rust, 0.1));
  [[0, 50], [2, 58], [4, 70], [6, 86]].forEach(([a, b]) => o.push(dot(X(a), Y(b), C.mustard, 8)));
  o.push(dot(X(20), Y(170), '#ffffff', 7), dot(X(20), Y(310), '#ffffff', 7));
  o.push(t(X(20) - 12, Y(170) + 44, 'Model A: 170', { size: 16, weight: 700, fill: C.tealDark, anchor: 'end' }));
  o.push(t(X(20) - 16, Y(310) + 6, 'Model B: 310', { size: 16, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(X(0.3), 146, 'data range 0 ≤ x ≤ 6', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(t(X(11), Y(88), 'A: P = 50 + 6x', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(X(7), Y(218), 'B: P = 50 + 3x + 0.5x²', { size: 18, weight: 700, fill: C.rust }));
  const n = note(60, 460, 780, [
    'Inside the data Model B matches every point; Model A is out by 4 at two points.',
    'At x = 20 the models give 170 and 310 hundred: a prediction that far out is extrapolation.',
    ['Comment on accuracy inside the data range, then on reliability outside it.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(460, n), 'Comparing two models', o.join('\n'));
}

function modulus() {
  const o = [];
  const x0 = 120, y0 = 380, u = 11, v = 2.0; // t 0..60, d 0..120
  const X = (x) => x0 + x * u, Y = (y) => y0 - y * v;
  o.push(rect(X(20), Y(40), X(40) - X(20), Y(0) - Y(40), '#f2e7b8', 'none', 0));
  o.push(arrow(X(-2), Y(0), X(64), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-8), X(0), Y(136), { w: 3 }));
  o.push(t(X(64), Y(0) - 14, 't (seconds)', { size: 17, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 12, Y(136) + 6, 'd (metres)', { size: 17, weight: 700 }));
  [10, 20, 30, 40, 50, 60].forEach((i) => o.push(tick(X(i), Y(0) + 22, String(i))));
  o.push(curve((x) => Math.abs(120 - 4 * x), 0, 60, X, Y, C.rust, 0.5));
  o.push(dash(X(0), Y(40), X(60), Y(40), C.ink, 2));
  o.push(dot(X(30), Y(0), C.mustard, 9), dot(X(20), Y(40), C.mustard, 8), dot(X(40), Y(40), C.mustard, 8));
  o.push(t(X(30), Y(0) + 50, 'passes the post at t = 30', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(X(2), Y(40) - 8, 'd = 40', { size: 15, weight: 700 }));
  o.push(t(X(20) - 14, Y(40) + 26, 't = 20', { size: 15, weight: 700, anchor: 'end' }));
  o.push(t(X(40) + 14, Y(40) + 26, 't = 40', { size: 15, weight: 700 }));
  o.push(t(X(40), Y(100), 'd = |120 − 4t|', { size: 20, weight: 700, fill: C.rust }));
  o.push(t(X(30), Y(40) - 12, 'within 40 m for 20 s', { size: 15, fill: C.olive, weight: 700, anchor: 'middle' }));
  const n = note(60, 440, 780, [
    'A modulus of a linear function models a distance that decreases and then increases.',
    'The gradient magnitude, 4, means a speed of 4 m/s, assumed constant through the post.',
    ['Refinement: different speeds before and after the post (arms of different steepness).', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(440, n), 'A modulus model of a runner', o.join('\n'));
}

export const figures = [
  { name: '01-quadratic-fit', after: '## Choosing a function family from data', svg: sunflower(), alt: 'Graph of h = 2 + 8.1t − t² through five data points up to t = 4, continuing as a dashed curve that falls back to zero at about t = 8.3.', caption: 'The quadratic fits the sunflower data exactly but predicts the plant shrinking after week 4, so it is valid only for roughly 0 ≤ t ≤ 4.' },
  { name: '02-reciprocal-cost', after: '## Finding the constants of a given model', svg: cost(), alt: 'Graph of C = 4 + 100/n through the points (10, 14) and (50, 6), approaching 4 as n increases.', caption: 'Worked example 2: C = 4 + 100/n, a fixed cost of £100 plus £4 per item, with C approaching £4 for large n.' },
  { name: '03-two-models', after: '## Comparing two models', svg: twoModels(), alt: 'Graph comparing a straight line model and a quadratic model against four population data points, diverging to 170 and 310 at x = 20.', caption: 'Model B matches all four data points, but the two models give 170 and 310 hundred at x = 20, so extrapolation is unreliable.' },
  { name: '04-modulus-runner', after: '## A modulus model', svg: modulus(), alt: 'V-shaped graph of d = |120 − 4t| reaching zero at t = 30 and equal to 40 at t = 20 and t = 40.', caption: 'The runner passes the post at t = 30 and is within 40 m of it between t = 20 and t = 40, a period of 20 seconds.' },
];
