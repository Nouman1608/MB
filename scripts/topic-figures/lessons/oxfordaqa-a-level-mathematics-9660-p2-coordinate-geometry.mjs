// Figures for OxfordAQA A-level Mathematics 9660, P2.3 Coordinate geometry in the (x, y) plane.
// Numbers are the lesson's own: worked example 3 (x = e^t, y = e^2t + 1 gives y = x^2 + 1, x > 0, y > 1),
// worked example 4 (x = 2t - 1, y = t^2, -1 <= t <= 2: arc of y = (x + 1)^2/4, -3 <= x <= 3, 0 <= y <= 4),
// worked example 5 (x = t/(1 + t), y = 1/(1 + t): the line x + y = 1 without (1, 0)),
// worked example 6 (x = t^2 - 4, y = t^3 - t: points (-4, 0), (-3, 0) twice, (0, 6), (0, -6); y^2 = (x + 4)(x + 3)^2).
import { C, svg, t, arrow } from '../style.mjs';
import { line, dash, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-mathematics-9660-p2-coordinate-geometry';
const W = 900;
const pl = (pts, col, w = 5, extra = '') => `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const open = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#ffffff" stroke="${C.rust}" stroke-width="4"/>`;
const ax = (xo, yo, xl, xr, yt, yb, xlab, ylab) => arrow(xl, yo, xr, yo, { color: C.ink, w: 3 }) + arrow(xo, yb, xo, yt, { color: C.ink, w: 3 }) +
  t(xr, yo + 30, xlab, { size: 18, weight: 700, anchor: 'end' }) + t(xo + 14, yt + 8, ylab, { size: 18, weight: 700 });

// ---------- 1. Exponentials: half a parabola ----------
function halfParabola() {
  const o = [];
  const xo = 450, yo = 400, sx = 130, sy = 38;
  const X = (x) => xo + x * sx, Y = (y) => yo - y * sy;
  o.push(ax(xo, yo, 90, 840, 100, yo + 0, 'x', 'y'));
  const L = [], R = [];
  for (let x = -2.4; x <= 0.0001; x += 0.05) L.push([X(x), Y(x * x + 1)]);
  for (let x = 0; x <= 2.4001; x += 0.05) R.push([X(x), Y(x * x + 1)]);
  o.push(pl(L, C.rockDark, 4, 'stroke-dasharray="8 7"'));
  o.push(pl(R, C.tealDark));
  o.push(open(X(0), Y(1)));
  o.push(t(X(0) - 18, Y(1) + 26, '(0, 1) not reached', { size: 17, weight: 700, anchor: 'end', fill: C.rust }));
  o.push(t(X(0.25), Y(6.3), 'x = eᵗ, y = e²ᵗ + 1', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(X(0.25), Y(6.3) + 24, 'only x > 0, y > 1', { size: 17, fill: C.tealDark }));
  o.push(t(X(-1.05), Y(6.1), 'rest of y = x² + 1', { size: 16, anchor: 'end', fill: C.muted }));
  o.push(t(X(-1.05), Y(6.1) + 20, 'is not on the curve', { size: 16, anchor: 'end', fill: C.muted }));
  const n = note(60, 450, 780, [
    'e²ᵗ = (eᵗ)² = x², so the Cartesian equation is y = x² + 1.',
    'But eᵗ > 0 for every t, so x > 0 and y > 1: the curve is the right-hand half of the parabola.',
    ['The vertex (0, 1) is not on the curve. State the restriction every time.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 450 + n.height + 40, 'Exponentials give only half a parabola', o.join('\n'));
}

// ---------- 2. A parameter with a range ----------
function arc() {
  const o = [];
  const xo = 450, yo = 410, sx = 80, sy = 45;
  const X = (x) => xo + x * sx, Y = (y) => yo - y * sy;
  o.push(ax(xo, yo, 70, 850, 110, yo + 0, 'x', 'y'));
  const full = [], part = [];
  for (let x = -4.4; x <= 4.0001; x += 0.05) full.push([X(x), Y((x + 1) * (x + 1) / 4)]);
  for (let x = -3; x <= 3.0001; x += 0.05) part.push([X(x), Y((x + 1) * (x + 1) / 4)]);
  o.push(pl(full, C.rockDark, 3.5, 'stroke-dasharray="8 7"'));
  o.push(pl(part, C.tealDark, 6));
  o.push(dot(X(-3), Y(1), C.mustard, 9), dot(X(-1), Y(0), C.mustard, 9), dot(X(3), Y(4), C.mustard, 9));
  o.push(t(X(-3) + 14, Y(1) - 34, 't = −1: (−3, 1)', { size: 17, weight: 700 }));
  o.push(t(X(-1) - 8, Y(0) + 26, 't = 0: (−1, 0)', { size: 17, weight: 700, anchor: 'end', fill: C.olive }));
  o.push(t(X(3) + 20, Y(4) + 6, 't = 2: (3, 4)', { size: 17, weight: 700 }));
  o.push(t(X(-1.3), Y(5.4), 'y = (x + 1)²/4', { size: 18, weight: 700, fill: C.tealDark, anchor: 'end' }));
  o.push(t(X(-1.3), Y(5.4) + 22, '−3 ≤ x ≤ 3, 0 ≤ y ≤ 4', { size: 17, fill: C.tealDark, anchor: 'end' }));
  const n = note(60, 480, 780, [
    'x = 2t − 1, y = t² for −1 ≤ t ≤ 2. Then t = (x + 1)/2 and y = (x + 1)²/4.',
    'End values of t give y = 1 and y = 4, but t = 0 is in the range and gives y = 0.',
    ['The curve is a finite arc, not the whole parabola: use turning values inside the range.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 480 + n.height + 40, 'A parameter with a range gives an arc', o.join('\n'));
}

// ---------- 3. Self-intersection ----------
function loop() {
  const o = [];
  const xo = 520, yo = 270, sx = 80, sy = 28;
  const X = (x) => xo + x * sx, Y = (y) => yo - y * sy;
  o.push(ax(xo, yo, 140, 640, 80, yo + 190, 'x', 'y'));
  const pts = [];
  for (let s = -2; s <= 2.0001; s += 0.02) pts.push([X(s * s - 4), Y(s * s * s - s)]);
  o.push(pl(pts, C.tealDark));
  o.push(dot(X(0), Y(6), C.mustard, 9), dot(X(0), Y(-6), C.mustard, 9), dot(X(-4), Y(0), C.mustard, 9), dot(X(-3), Y(0), C.rust, 10));
  o.push(t(X(0) + 14, Y(6) + 6, '(0, 6): t = 2', { size: 17, weight: 700 }));
  o.push(t(X(0) + 14, Y(-6) + 6, '(0, −6): t = −2', { size: 17, weight: 700 }));
  o.push(t(X(-4) - 12, Y(0) + 26, '(−4, 0): t = 0', { size: 17, weight: 700, anchor: 'end' }));
  o.push(t(X(-3) + 30, Y(0) - 44, '(−3, 0)', { size: 17, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(X(-3) + 30, Y(0) - 24, 't = 1 and t = −1', { size: 15, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(rect(655, 130, 205, 150, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(670, 164, 'Cartesian form', { size: 17, weight: 700 }));
  o.push(t(670, 196, 'y² = (x + 4)(x + 3)²', { size: 16 }));
  o.push(t(670, 224, 'for x ≥ −4', { size: 16 }));
  o.push(t(670, 258, '(from t² ≥ 0)', { size: 15, fill: C.muted }));
  const n = note(60, 480, 780, [
    'x = t² − 4, y = t³ − t = t(t − 1)(t + 1). On the x-axis t = 0, 1 or −1; on the y-axis t = ±2.',
    'Two different values, t = 1 and t = −1, give the same point (−3, 0), so the curve crosses itself.',
    ['Each point corresponds to one value of t, so special points are easier in parametric form.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 480 + n.height + 40, 'Axes and a self-intersection', o.join('\n'));
}

// ---------- 4. A missing point ----------
function missing() {
  const o = [];
  const xo = 450, yo = 270, s = 60;
  const X = (x) => xo + x * s, Y = (y) => yo - y * s;
  o.push(ax(xo, yo, 110, 800, 90, yo + 150, 'x', 'y'));
  o.push(line(X(-1.6), Y(2.6), X(3.6), Y(-2.6), C.tealDark, 5));
  o.push(open(X(1), Y(0)));
  o.push(dot(X(0), Y(1), C.mustard, 8));
  o.push(t(X(1) + 18, Y(0) - 40, '(1, 0)', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(X(1) + 18, Y(0) - 18, 'never reached', { size: 16, fill: C.rust }));
  o.push(t(X(1.9), Y(2.0), 'x + y = 1', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(X(1.9), Y(2.0) + 26, 'x = t/(1 + t), y = 1/(1 + t)', { size: 16, fill: C.muted }));
  const n = note(60, 450, 780, [
    'x + y = t/(1 + t) + 1/(1 + t) = (t + 1)/(1 + t) = 1, so every point lies on the line x + y = 1.',
    'y = 1/(1 + t) can never be 0, so the point (1, 0) is never reached; every other point is.',
    ['The curve is the line x + y = 1 with the point (1, 0) removed (t ≠ −1).', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 450 + n.height + 40, 'A missing point on a line', o.join('\n'));
}

export const figures = [
  { name: '01-exponential-half-parabola', after: '### Worked example 3: exponentials', svg: halfParabola(),
    alt: 'Graph of y equals x squared plus 1 for x greater than 0 only: the parametric curve x equals e to the t, y equals e to the 2t plus 1 is the right-hand half of the parabola, and the vertex at (0, 1) is not reached.',
    caption: 'Worked example 3: eᵗ > 0, so the curve is only the half of y = x² + 1 with x > 0.' },
  { name: '02-parameter-range-arc', after: '### Worked example 4: a parameter with a range', svg: arc(),
    alt: 'The parabola y equals (x plus 1) squared over 4 with only the arc from (minus 3, 1) at t equals minus 1, through the vertex (minus 1, 0) at t equals 0, to (3, 4) at t equals 2 drawn as part of the curve.',
    caption: 'Worked example 4: for −1 ≤ t ≤ 2 the curve is the arc with −3 ≤ x ≤ 3 and 0 ≤ y ≤ 4.' },
  { name: '03-missing-point', after: '### Worked example 5: a missing point', svg: missing(),
    alt: 'The line x plus y equals 1 drawn with an open circle at the point (1, 0), which the parametric curve x equals t over (1 plus t), y equals 1 over (1 plus t) never reaches.',
    caption: 'Worked example 5: the curve is the line x + y = 1 with the point (1, 0) removed.' },
  { name: '04-self-intersection', after: '### Worked example 6: axes and a self-intersection', svg: loop(),
    alt: 'The curve x equals t squared minus 4, y equals t cubed minus t, with a loop. It meets the axes at (minus 4, 0), (minus 3, 0), (0, 6) and (0, minus 6) and crosses itself at (minus 3, 0), reached when t equals 1 and t equals minus 1.',
    caption: 'Worked example 6: t = 1 and t = −1 both give (−3, 0), so the curve crosses itself there.' },
];
