// Figures for OxfordAQA A-level Mathematics 9660, S2.3 Exponential distribution.
// Numbers are the lesson's own: worked example 1 (Exp(0.25), P(2 < X < 6) = 0.383),
// worked example 2 (Exp(0.4): q1 = 0.719, median 1.73, mean 2.5, q3 3.47 km),
// worked example 4 (Exp(0.1): P(X > 8 | X > 3) = e^-0.5 = 0.607 = P(X > 5)).
import { C, svg, t, arrow } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-mathematics-9660-s2-exponential-distribution';
const W = 900;
const pl = (pts, col, w = 5) => `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;

// ---------- 1. Poisson events and the gap between them ----------
function link() {
  const o = [];
  const y = 250;
  o.push(arrow(70, y, 840, y, { color: C.ink, w: 4 }));
  o.push(t(840, y + 32, 'time or distance', { size: 17, weight: 700, anchor: 'end' }));
  const ev = [120, 250, 330, 520, 610, 770];
  ev.forEach((x) => o.push(dot(x, y, C.mustard, 10)));
  o.push(line(330, y + 30, 520, y + 30, C.rust, 5));
  o.push(line(330, y + 20, 330, y + 40, C.rust, 4), line(520, y + 20, 520, y + 40, C.rust, 4));
  o.push(t(425, y + 62, 'gap X ~ Exp(λ)', { size: 20, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(425, y + 86, 'length between consecutive events', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(line(180, y - 40, 570, y - 40, C.tealDark, 5));
  o.push(line(180, y - 50, 180, y - 30, C.tealDark, 4), line(570, y - 50, 570, y - 30, C.tealDark, 4));
  o.push(t(375, y - 66, 'interval of length t: number of events ~ Poisson(λt)', { size: 19, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(450, 130, 'events occur singly, independently, at random, at a constant average rate λ', { size: 18, anchor: 'middle', fill: C.muted }));
  o.push(t(450, 108, 'A Poisson process (events drawn for illustration)', { size: 16, weight: 700, anchor: 'middle', fill: C.muted }));
  const n = note(60, 400, 780, [
    'Number of events in an interval of length t is Poisson with mean λt.',
    'The length of the interval between consecutive events is exponential with parameter λ.',
    ['“No event in an interval of length x” is the same as “the gap is longer than x”: P(X > x) = e^(−λx).', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 400 + n.height + 40, 'Poisson events and the exponential gap', o.join('\n'));
}

// ---------- 2. pdf and the area for P(2 < X < 6) ----------
function pdf() {
  const o = [];
  const x0 = 110, y0 = 400, sx = 60, sy = 960;
  const X = (x) => x0 + x * sx, Y = (f) => y0 - f * sy;
  o.push(axes(x0, y0, 730, 300, 'x', 'f(x)'));
  const f = (x) => 0.25 * Math.exp(-0.25 * x);
  const area = [[X(2), Y(0)]];
  for (let x = 2; x <= 6.0001; x += 0.05) area.push([X(x), Y(f(x))]);
  area.push([X(6), Y(0)]);
  o.push(`<polygon points="${area.map((p) => p.join(',')).join(' ')}" fill="${C.cream}" stroke="${C.olive}" stroke-width="2"/>`);
  const p = [];
  for (let x = 0; x <= 12.0001; x += 0.1) p.push([X(x), Y(f(x))]);
  o.push(pl(p, C.tealDark));
  o.push(t(x0 - 12, Y(0.25) + 5, '0.25', { size: 15, anchor: 'end', fill: C.muted }));
  [2, 6, 10].forEach((x) => o.push(t(X(x), y0 + 22, String(x), { size: 15, anchor: 'middle', fill: C.muted })));
  o.push(t(X(3.3), Y(0.055), 'P(2 &lt; X &lt; 6)', { size: 18, weight: 700, fill: C.olive, anchor: 'middle' }));
  o.push(t(X(3.3), Y(0.055) + 24, '= 0.383', { size: 18, weight: 700, fill: C.olive, anchor: 'middle' }));
  o.push(t(X(5.5), Y(0.2), 'f(x) = 0.25e^(−0.25x)', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(X(5.5), Y(0.2) + 26, 'X ~ Exp(0.25)', { size: 16, fill: C.muted }));
  const n = note(60, 470, 780, [
    'F(x) = ∫₀ˣ 0.25e^(−0.25u) du = 1 − e^(−0.25x), for x ≥ 0.',
    'P(2 &lt; X &lt; 6) = F(6) − F(2) = e^(−0.5) − e^(−1.5) = 0.6065 − 0.2231 = 0.383.',
    ['The shaded area is the probability; P(X = 2) = 0 because X is continuous.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'The pdf and an area under it', o.join('\n'));
}

// ---------- 3. Median, quartiles and the long tail ----------
function quartiles() {
  const o = [];
  const x0 = 110, y0 = 400, sx = 85, sy = 650;
  const X = (x) => x0 + x * sx, Y = (f) => y0 - f * sy;
  const f = (x) => 0.4 * Math.exp(-0.4 * x);
  o.push(axes(x0, y0, 730, 300, 'distance x (km)', 'f(x)'));
  const q1 = Math.log(4 / 3) / 0.4, md = Math.LN2 / 0.4, q3 = Math.log(4) / 0.4;
  const cuts = [0, q1, md, q3, 8.2];
  const fills = ['#dce9e7', '#f2e7b8', '#dce9e7', '#f2e7b8'];
  for (let i = 0; i < 4; i++) {
    const pts = [[X(cuts[i]), Y(0)]];
    for (let x = cuts[i]; x <= cuts[i + 1] + 0.0001; x += 0.04) pts.push([X(x), Y(f(x))]);
    pts.push([X(cuts[i + 1]), Y(0)]);
    o.push(`<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${fills[i]}"/>`);
  }
  const p = [];
  for (let x = 0; x <= 8.2; x += 0.05) p.push([X(x), Y(f(x))]);
  o.push(pl(p, C.tealDark));
  const marks = [[q1, 'q₁ = 0.719', 120, C.tealDark], [md, 'median = 1.73', 168, C.rust], [2.5, 'mean = 2.5', 216, C.olive], [q3, 'q₃ = 3.47', 264, C.tealDark]];
  marks.forEach(([x, lab, ty, col]) => {
    o.push(dash(X(x), y0, X(x), ty + 8, col, 2.5));
    o.push(t(X(x) + 8, ty + 4, lab, { size: 18, weight: 700, fill: col }));
  });
  [0, 2, 4, 6, 8].forEach((x) => o.push(t(X(x), y0 + 22, String(x), { size: 15, anchor: 'middle', fill: C.muted })));
  o.push(t(X(5.3), Y(0.23), 'X ~ Exp(0.4)', { size: 18, weight: 700, fill: C.muted }));
  o.push(t(X(5.3), Y(0.23) + 24, 'each shaded band holds 25%', { size: 16, fill: C.muted }));
  const n = note(60, 470, 780, [
    'Faults along a cable, rate 0.4 per km: mean 1/0.4 = 2.5 km, median (ln 2)/0.4 = 1.73 km.',
    'q₁ = ln(4/3)/0.4 = 0.719 km, q₃ = (ln 4)/0.4 = 3.47 km, so IQR = 3.47 − 0.719 = 2.75 km.',
    ['The median is below the mean: a few long gaps pull the mean up (long right tail).', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'Median, quartiles and the mean', o.join('\n'));
}

// ---------- 4. No memory ----------
function memory() {
  const o = [];
  const x0 = 110, y0 = 400, sx = 28, sy = 300;
  const X = (x) => x0 + x * sx, Y = (s) => y0 - s * sy;
  o.push(axes(x0, y0, 730, 330, 'x (minutes)', 'P(X > x)'));
  const p = [];
  for (let x = 0; x <= 25; x += 0.25) p.push([X(x), Y(Math.exp(-0.1 * x))]);
  o.push(pl(p, C.tealDark));
  [[3, 'P(X > 3) = e^(−0.3)'], [8, 'P(X > 8) = e^(−0.8)']].forEach(([x, lab]) => {
    const yy = Y(Math.exp(-0.1 * x));
    o.push(dash(X(x), y0, X(x), yy, C.muted), dash(x0, yy, X(x), yy, C.muted), dot(X(x), yy, C.mustard, 9));
    o.push(t(X(x) + 16, yy - 14, lab, { size: 17, weight: 700 }));
    o.push(t(X(x), y0 + 22, String(x), { size: 15, anchor: 'middle', fill: C.muted }));
  });
  o.push(t(x0 - 12, Y(1) + 5, '1', { size: 15, anchor: 'end', fill: C.muted }));
  o.push(rect(480, 96, 380, 118, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(496, 128, 'P(X > 8 | X > 3) = e^(−0.8) / e^(−0.3)', { size: 16, weight: 700 }));
  o.push(t(496, 160, '= e^(−0.5) = 0.607 (3 s.f.)', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(496, 192, '= P(X > 5)', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(X(20), Y(Math.exp(-2)) - 14, 'X ~ Exp(0.1)', { size: 17, weight: 700, fill: C.muted, anchor: 'middle' }));
  const n = note(60, 470, 780, [
    'Help-desk calls: no call in the 3 minutes since the last one. P(X > 8 | X > 3) = P(X > 8)/P(X > 3).',
    'The answer equals P(X > 5): having waited 3 minutes does not change the chance of 5 more.',
    ['This follows from the independence of events in the Poisson process.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'No memory: the survivor function', o.join('\n'));
}

export const figures = [
  { name: '01-poisson-link', after: '## 1. When the model applies', svg: link(),
    alt: 'A timeline of events from a Poisson process. The number of events in an interval of length t is Poisson with mean lambda t, and the gap between consecutive events is exponential with parameter lambda.',
    caption: 'Counts in an interval are Poisson(λt); the gap between consecutive events is Exp(λ).' },
  { name: '02-pdf-area', after: '### Worked example 1', svg: pdf(),
    alt: 'Graph of the exponential pdf f of x equals 0.25 e to the minus 0.25x with the area between x equals 2 and x equals 6 shaded. That area is the probability P of 2 less than X less than 6, which is 0.383.',
    caption: 'Worked example 1: for X ~ Exp(0.25), the shaded area P(2 < X < 6) = 0.383.' },
  { name: '03-median-quartiles', after: '### Worked example 2', svg: quartiles(),
    alt: 'Graph of the exponential pdf with rate 0.4 split into four bands of 25 percent each by the lower quartile 0.719, the median 1.73 and the upper quartile 3.47 kilometres. The mean 2.5 kilometres lies to the right of the median.',
    caption: 'Worked example 2: Exp(0.4) has q₁ = 0.719, median 1.73, mean 2.5 and q₃ = 3.47 km.' },
  { name: '04-no-memory', after: '### Worked example 4: given that', svg: memory(),
    alt: 'Survivor function P of X greater than x equals e to the minus 0.1x. The conditional probability P of X greater than 8 given X greater than 3 is e to the minus 0.8 divided by e to the minus 0.3, which is e to the minus 0.5, 0.607, equal to P of X greater than 5.',
    caption: 'Worked example 4: P(X > 8 | X > 3) = e^(−0.5) = P(X > 5); time already waited does not matter.' },
];
