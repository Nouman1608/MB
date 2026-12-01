// Figures for OxfordAQA A-level Mathematics 9660, P2.5 Exponentials and logarithms.
// Numbers are the lesson's own: e^x and ln x as inverses (key points (0, 1), (1, e), (1, 0), (e, 1));
// worked example 1 (y = 3 - 2e^-x: (0, 1), asymptote y = 3, x-intercept -ln 1.5 = -0.405);
// worked example 2 (y = ln(3x - 6): x > 2, asymptote x = 2, x-intercept 7/3);
// worked example 7 (theta = 20 + 70e^(-kt), 90 at t = 0, 55 at t = 10, gap 70, 35, 17.5, 30 C at 28.1 min).
import { C, svg, t, arrow } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-mathematics-9660-p2-exponentials-and-logarithms';
const W = 900;
const pl = (pts, col, w = 5, extra = '') => `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const ax = (xo, yo, xl, xr, yt, yb, xlab, ylab) => arrow(xl, yo, xr, yo, { color: C.ink, w: 3 }) + arrow(xo, yb, xo, yt, { color: C.ink, w: 3 }) +
  t(xr, yo + 30, xlab, { size: 18, weight: 700, anchor: 'end' }) + t(xo + 14, yt + 8, ylab, { size: 18, weight: 700 });

// ---------- 1. e^x and ln x are inverses ----------
function inverse() {
  const o = [];
  const xo = 250, yo = 310, s = 60;
  const X = (x) => xo + x * s, Y = (y) => yo - y * s;
  o.push(ax(xo, yo, 40, 600, 90, 500, 'x', 'y'));
  o.push(line(X(-2.9), Y(-2.9), X(3.8), Y(3.8), C.muted, 2.5).replace('stroke-linecap="round"', 'stroke-dasharray="8 7"'));
  o.push(t(X(3.8) + 10, Y(3.8) + 6, 'y = x', { size: 17, weight: 700, fill: C.muted }));
  const E = [], L = [];
  for (let x = -3.4; x <= 1.38; x += 0.04) E.push([X(x), Y(Math.exp(x))]);
  for (let x = 0.075; x <= 4.2; x += 0.04) L.push([X(x), Y(Math.log(x))]);
  o.push(pl(E, C.tealDark), pl(L, C.rust));
  o.push(dot(X(0), Y(1), C.mustard, 8), dot(X(1), Y(Math.E), C.mustard, 8), dot(X(1), Y(0), C.mustard, 8), dot(X(Math.E), Y(1), C.mustard, 8));
  o.push(t(X(0) - 14, Y(1) - 6, '(0, 1)', { size: 17, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(t(X(1) - 14, Y(Math.E) - 4, '(1, e)', { size: 17, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(t(X(1) + 6, Y(0) + 26, '(1, 0)', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(X(Math.E) + 14, Y(1) + 22, '(e, 1)', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(X(-3.3), Y(Math.exp(-3.3)) - 50, 'y = eˣ', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(X(2.3), Y(Math.log(2.3)) - 26, 'y = ln x', { size: 20, weight: 700, fill: C.rust }));
  o.push(rect(630, 150, 235, 280, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(646, 184, 'Inverse functions', { size: 17, weight: 700 }));
  o.push(t(646, 218, 'y = eˣ', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(646, 242, 'domain: all real x', { size: 15 }));
  o.push(t(646, 264, 'range: y > 0', { size: 15 }));
  o.push(t(646, 308, 'y = ln x', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(646, 332, 'domain: x > 0', { size: 15 }));
  o.push(t(646, 354, 'range: all real y', { size: 15 }));
  o.push(t(646, 396, 'reflections in y = x', { size: 15, fill: C.muted }));
  const n = note(60, 520, 780, [
    'ln(eˣ) = x for all real x, and e^(ln x) = x for x > 0.',
    'The domain of one is the range of the other, so the graphs are reflections in the line y = x.',
    ['Asymptotes swap too: y = 0 (the x-axis) for eˣ and x = 0 (the y-axis) for ln x.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 520 + n.height + 40, 'eˣ and ln x: inverse functions', o.join('\n'));
}

// ---------- 2. y = 3 - 2e^-x ----------
function sketch1() {
  const o = [];
  const xo = 330, yo = 250, sx = 100, sy = 50;
  const X = (x) => xo + x * sx, Y = (y) => yo - y * sy;
  o.push(ax(xo, yo, 150, 820, 75, 440, 'x', 'y'));
  o.push(dash(150, Y(3), 800, Y(3), C.rust, 3));
  const p = [];
  for (let x = -1.25; x <= 4.4; x += 0.05) p.push([X(x), Y(3 - 2 * Math.exp(-x))]);
  o.push(pl(p, C.tealDark));
  const xi = -Math.log(1.5);
  o.push(dot(X(0), Y(1), C.mustard, 9), dot(X(xi), Y(0), C.mustard, 9));
  o.push(t(X(0) + 16, Y(1) + 24, '(0, 1)', { size: 18, weight: 700 }));
  o.push(t(X(xi) - 12, Y(0) - 16, '(−ln 1.5, 0) ≈ (−0.405, 0)', { size: 17, weight: 700, anchor: 'end' }));
  o.push(t(800, Y(3) - 12, 'asymptote y = 3', { size: 18, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(X(0.5), Y(-2.6), 'x → −∞: y → −∞', { size: 16, fill: C.muted }));
  o.push(t(X(2.2), Y(3) + 70, 'y = 3 − 2e⁻ˣ', { size: 21, weight: 700, fill: C.tealDark }));
  const n = note(60, 480, 780, [
    'y-intercept: x = 0 gives y = 3 − 2 = 1. x-intercept: e⁻ˣ = 3/2, so x = −ln 1.5.',
    'As x → ∞, e⁻ˣ → 0, so y → 3 from below: a horizontal asymptote.',
    ['Label intercepts, the asymptote equation and the behaviour at both ends; exact values.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 480 + n.height + 40, 'Sketching y = 3 − 2e⁻ˣ', o.join('\n'));
}

// ---------- 3. y = ln(3x - 6) ----------
function sketch2() {
  const o = [];
  const xo = 110, yo = 270, sx = 100, sy = 55;
  const X = (x) => xo + x * sx, Y = (y) => yo - y * sy;
  o.push(ax(xo, yo, 70, 800, 90, 460, 'x', 'y'));
  o.push(dash(X(2), 95, X(2), 450, C.rust, 3));
  const p = [];
  for (let x = 2.012; x <= 6.5; x += 0.02) p.push([X(x), Y(Math.log(3 * x - 6))]);
  o.push(pl(p, C.tealDark));
  o.push(dot(X(7 / 3), Y(0), C.mustard, 9));
  o.push(t(X(7 / 3) + 16, Y(0) + 28, '(7/3, 0)', { size: 18, weight: 700 }));
  o.push(t(X(2) - 12, 130, 'asymptote x = 2', { size: 18, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(X(4.6), Y(2.2) + 34, 'y = ln(3x − 6)', { size: 21, weight: 700, fill: C.tealDark }));
  o.push(t(X(0.15), Y(-2.1), 'no y-intercept: x = 0', { size: 16, weight: 700, fill: C.muted }));
  o.push(t(X(0.15), Y(-2.1) + 22, 'is outside the domain', { size: 16, fill: C.muted }));
  const n = note(60, 490, 780, [
    'Domain: 3x − 6 > 0, so x > 2. As x → 2 from above, y → −∞: vertical asymptote x = 2.',
    'x-intercept: ln(3x − 6) = 0 when 3x − 6 = 1, so x = 7/3.',
    ['y increases without limit but slowly. A curve crossing the y-axis ignores the domain.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 490 + n.height + 40, 'Sketching y = ln(3x − 6)', o.join('\n'));
}

// ---------- 4. Cooling tea ----------
function tea() {
  const o = [];
  const x0 = 120, y0 = 410, sx = 17, sy = 3.2;
  const X = (m) => x0 + m * sx, Y = (d) => y0 - d * sy;
  o.push(axes(x0, y0, 700, 295, 'time t (minutes)', 'temperature θ (°C)'));
  o.push(dash(x0, Y(20), X(40), Y(20), C.rust, 3));
  const p = [];
  const k = Math.LN2 / 10;
  for (let m = 0; m <= 40.001; m += 0.5) p.push([X(m), Y(20 + 70 * Math.exp(-k * m))]);
  o.push(pl(p, C.tealDark));
  [[0, 90], [10, 55], [28.1, 30]].forEach(([m, d]) => {
    o.push(dot(X(m), Y(d), C.mustard, 9));
    o.push(dash(X(m), Y(d), X(m), y0, C.muted), dash(x0, Y(d), X(m), Y(d), C.muted));
    o.push(t(x0 - 12, Y(d) + 5, String(d), { size: 15, anchor: 'end', fill: C.muted }));
  });
  [10, 20, 30, 40].forEach((m) => o.push(t(X(m), y0 + 22, String(m), { size: 15, anchor: 'middle', fill: C.muted })));
  o.push(t(X(40), Y(20) + 26, 'room temperature, 20 °C', { size: 17, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(X(10) + 16, Y(55) - 18, 't = 10: 55 °C', { size: 17, weight: 700 }));
  o.push(t(X(28.1) + 14, Y(30) - 16, '30 °C at t ≈ 28.1', { size: 17, weight: 700 }));
  o.push(t(X(3.5), Y(84), 'θ = 20 + 70e⁻ᵏᵗ', { size: 20, weight: 700, fill: C.tealDark }));
  const n = note(60, 500, 780, [
    'θ = 20 + be⁻ᵏᵗ: t = 0 gives b = 70. At t = 10, 55 = 20 + 70e^(−10k), so e^(−10k) = 1/2.',
    'k = (ln 2)/10 = 0.0693. The gap above the room temperature halves every 10 minutes: 70, 35, 17.5.',
    ['T = a + be⁻ᵏᵗ decays towards the long-term value a; a + b is the starting value.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 500 + n.height + 40, 'A model with a long-term value: cooling tea', o.join('\n'));
}

export const figures = [
  { name: '01-inverse-graphs', after: '## 3. ln x as the inverse of eˣ', svg: inverse(),
    alt: 'Graphs of y equals e to the x and y equals ln x, reflections of each other in the dashed line y equals x. Key points are (0, 1) and (1, e) on e to the x, and (1, 0) and (e, 1) on ln x.',
    caption: 'eˣ and ln x are inverses: their graphs are reflections in y = x.' },
  { name: '02-sketch-3-minus-2e', after: '### Worked example 1: y = 3 − 2e⁻ˣ', svg: sketch1(),
    alt: 'Sketch of y equals 3 minus 2 e to the minus x. It passes through (0, 1) and crosses the x-axis at minus ln 1.5, about minus 0.405, rising towards the horizontal asymptote y equals 3.',
    caption: 'Worked example 1: intercepts (0, 1) and (−ln 1.5, 0), asymptote y = 3.' },
  { name: '03-sketch-ln', after: '### Worked example 2: y = ln(3x − 6)', svg: sketch2(),
    alt: 'Sketch of y equals ln of (3x minus 6). The domain is x greater than 2, with a vertical asymptote at x equals 2. The curve crosses the x-axis at x equals 7 over 3 and does not cross the y-axis.',
    caption: 'Worked example 2: domain x > 2, asymptote x = 2, x-intercept 7/3.' },
  { name: '04-cooling-model', after: '### Worked example 7: a model with a long-term value', svg: tea(),
    alt: 'Graph of theta equals 20 plus 70 e to the minus kt for cooling tea. The temperature starts at 90 degrees Celsius, is 55 degrees after 10 minutes, reaches 30 degrees after about 28.1 minutes and approaches the room temperature of 20 degrees.',
    caption: 'Worked example 7: the temperature gap halves every 10 minutes (70, 35, 17.5), approaching 20 °C.' },
];
