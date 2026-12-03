// Figures for OxfordAQA A-level Mathematics 9660, M1.2 Motion in a straight line with variable acceleration.
// Numbers are the lesson's own: worked example 1 (s = t^4 - 8t^3 + 18t^2, v = 4t(t - 3)^2, a = 12(t - 1)(t - 3), 16 m/s at t = 1, 32 m in 4 s),
// worked example 2 (v = (t - 2)(t - 4), a = 2t - 6, v(3) = -1), worked example 5 (s = t^3 - 9t^2 + 24t; s(2) = 20, s(4) = 16, s(5) = 20; 28 m, 20 m).
import { C, svg, t, arrow } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-mathematics-9660-m1-motion-variable-acceleration';
const W = 900;
const pl = (pts, col, w = 5) => `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;

// ---------- 1. The calculus chain ----------
function chain() {
  const o = [];
  const bx = [50, 355, 660], bw = 190, y = 170, h = 100;
  const items = [['displacement', 's = t⁴ − 8t³ + 18t²'], ['velocity', 'v = 4t(t − 3)²'], ['acceleration', 'a = 12(t − 1)(t − 3)']];
  items.forEach(([n, e], i) => {
    o.push(rect(bx[i], y, bw, h, i === 1 ? C.cream : C.tealLight, i === 1 ? C.olive : C.tealDark, 3, 12));
    o.push(t(bx[i] + bw / 2, y + 38, n, { size: 19, weight: 700, anchor: 'middle' }));
    o.push(t(bx[i] + bw / 2, y + 72, e, { size: 18, anchor: 'middle', fill: C.muted }));
  });
  [0, 1].forEach((i) => {
    const a = bx[i] + bw + 6, b = bx[i + 1] - 6;
    o.push(arrow(a, y + 32, b, y + 32, { color: C.rust, marker: 'ahR', w: 4 }));
    o.push(t((a + b) / 2, y + 20, 'differentiate', { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
    o.push(arrow(b, y + 72, a, y + 72, { color: C.tealDark, marker: 'ahT', w: 4 }));
    o.push(t((a + b) / 2, y + 98, 'integrate + c', { size: 15, weight: 700, anchor: 'middle', fill: C.tealDark }));
  });
  o.push(t(450, 110, 'Worked example 1: s = t⁴ − 8t³ + 18t² metres', { size: 19, weight: 700, anchor: 'middle' }));
  const n = note(60, 330, 780, [
    'Going down the chain loses nothing: v = ds/dt and a = dv/dt = d²s/dt².',
    'Here v = 4t³ − 24t² + 36t = 4t(t − 3)² and a = 12t² − 48t + 36 = 12(t − 1)(t − 3).',
    ['Going up needs a constant of integration each time, fixed by a condition such as s = 0 when t = 0.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 330 + n.height + 40, 'The calculus chain', o.join('\n'));
}

// ---------- 2. A repeated root: touching, not crossing ----------
function touching() {
  const o = [];
  const x0 = 130, y0 = 400, sx = 150, sy = 15;
  const X = (s) => x0 + s * sx, Y = (v) => y0 - v * sy;
  o.push(axes(x0, y0, 700, 300, 'time t (s)', 'velocity (m s⁻¹)'));
  const pts = [];
  for (let s = 0; s <= 4.0001; s += 0.04) pts.push([X(s), Y(4 * s * (s - 3) * (s - 3))]);
  o.push(pl(pts, C.tealDark));
  o.push(dash(X(1), Y(16), X(1), y0, C.muted), dash(x0, Y(16), X(1), Y(16), C.muted));
  o.push(dot(X(1), Y(16), C.mustard, 9), dot(X(3), Y(0), C.rust, 9));
  o.push(t(x0 - 12, Y(16) + 5, '16', { size: 16, anchor: 'end', fill: C.muted }));
  [1, 2, 3, 4].forEach((s) => o.push(t(X(s), y0 + 24, String(s), { size: 16, anchor: 'middle', fill: C.muted })));
  o.push(t(X(1) + 22, Y(16) - 4, 'greatest velocity for 0 &lt; t &lt; 3: 16 m s⁻¹ at t = 1 (a = 0)', { size: 17, weight: 700, fill: C.olive }));
  o.push(arrow(X(3), y0 + 66, X(3), y0 + 38, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(t(X(3), y0 + 92, 'v = 0 at t = 3 but v does not change sign:', { size: 17, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(X(3), y0 + 114, 'the particle stops for an instant and keeps going', { size: 17, weight: 700, fill: C.rust, anchor: 'middle' }));
  const n = note(60, 540, 780, [
    'v = 4t(t − 3)². For t &gt; 0, 4t &gt; 0 and (t − 3)² ≥ 0, so v ≥ 0 throughout.',
    'A squared factor gives a touching zero, not a crossing. Test the sign of v either side of each root.',
    ['Never reverses, so distance in the first 4 s = s(4) − s(0) = 32 m.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 540 + n.height + 40, 'At rest does not always mean turning round', o.join('\n'));
}

// ---------- 3. Speeding up and slowing down ----------
function speeding() {
  const o = [];
  const x0 = 110, zy = 330, sx = 140, sy = 25;
  const X = (s) => x0 + s * sx, Y = (v) => zy - v * sy;
  o.push(arrow(x0, zy + 60, x0, 100, { color: C.ink, w: 3 }));
  o.push(arrow(x0 - 10, zy, 840, zy, { color: C.ink, w: 3 }));
  o.push(t(x0 + 14, 112, 'velocity (m s⁻¹)', { size: 17, weight: 700 }));
  o.push(t(840, zy - 12, 'time t (s)', { size: 17, weight: 700, anchor: 'end' }));
  const seg = (a, b, col) => { const p = []; for (let s = a; s <= b + 0.0001; s += 0.04) p.push([X(s), Y((s - 2) * (s - 4))]); o.push(pl(p, col)); };
  seg(0, 2, C.rust); seg(2, 3, C.tealDark); seg(3, 4, C.rust); seg(4, 5, C.tealDark);
  [2, 4].forEach((s) => o.push(t(X(s), zy + 46, String(s), { size: 16, anchor: 'middle', fill: C.muted })));
  o.push(dot(X(2), zy, C.mustard, 8), dot(X(4), zy, C.mustard, 8), dot(X(3), Y(-1), C.mustard, 8));
  o.push(t(X(3), zy + 46, 't = 3: v = −1', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(x0 - 12, Y(8) + 5, '8', { size: 16, anchor: 'end', fill: C.muted }));
  o.push(line(520, 150, 560, 150, C.rust, 5), t(572, 156, 'slowing down (opposite signs)', { size: 16, weight: 700, fill: C.rust }));
  o.push(line(520, 182, 560, 182, C.tealDark, 5), t(572, 188, 'speeding up (same signs)', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(520, 224, 'v = (t − 2)(t − 4), a = 2t − 6', { size: 17, weight: 700 }));
  const n = note(60, 420, 780, [
    '0 &lt; t &lt; 2: v +, a −, slowing down.      2 &lt; t &lt; 3: v −, a −, speeding up.',
    '3 &lt; t &lt; 4: v −, a +, slowing down.      t &gt; 4: v +, a +, speeding up.',
    ['A negative acceleration does not by itself mean slowing down.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 420 + n.height + 40, 'Speeding up and slowing down', o.join('\n'));
}

// ---------- 4. Displacement, distance and returning to O ----------
function returning() {
  const o = [];
  const x0 = 130, y0 = 380, sx = 140, sy = 10;
  const X = (s) => x0 + s * sx, Y = (m) => y0 - m * sy;
  o.push(axes(x0, y0, 700, 280, 'time t (s)', 'displacement s (m)'));
  const pts = [];
  for (let s = 0; s <= 5.0001; s += 0.05) pts.push([X(s), Y(s * s * s - 9 * s * s + 24 * s)]);
  o.push(pl(pts, C.tealDark));
  [[2, 20], [4, 16], [5, 20]].forEach(([a, b]) => {
    o.push(dash(X(a), Y(b), X(a), y0, C.muted), dash(x0, Y(b), X(a), Y(b), C.muted), dot(X(a), Y(b), C.mustard, 9));
    o.push(t(X(a) + (a === 5 ? -14 : 14), Y(b) - 12 + (a === 4 ? 40 : 0), `s(${a}) = ${b}`, { size: 17, weight: 700, anchor: a === 5 ? 'end' : 'start' }));
  });
  [20, 16].forEach((m) => o.push(t(x0 - 12, Y(m) + 5, String(m), { size: 15, anchor: 'end', fill: C.muted })));
  [2, 4, 5].forEach((s) => o.push(t(X(s), y0 + 22, String(s), { size: 15, anchor: 'middle', fill: C.muted })));
  const bar = (a, b, col, lab) => { o.push(line(X(a) + 4, y0 + 64, X(b) - 4, y0 + 64, col, 6)); o.push(t((X(a) + X(b)) / 2, y0 + 92, lab, { size: 16, weight: 700, anchor: 'middle', fill: col })); };
  bar(0, 2, C.tealDark, '20 m forwards'); bar(2, 4, C.rust, '4 m back'); bar(4, 5, C.tealDark, '4 m forwards');
  const n = note(60, 520, 780, [
    's = t³ − 9t² + 24t. Return to O needs s = 0, that is t(t² − 9t + 24) = 0.',
    'The quadratic has discriminant 81 − 96 = −15 &lt; 0, so the only root is t = 0: it never returns.',
    ['Distance in the first 5 s = 20 + 4 + 4 = 28 m, but the displacement is 20 m.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 520 + n.height + 40, 'Displacement and distance: split where v changes sign', o.join('\n'));
}

export const figures = [
  { name: '01-calculus-chain', after: '## The calculus chain', svg: chain(),
    alt: 'Chain showing displacement s equals t to the fourth minus 8 t cubed plus 18 t squared, differentiated to velocity v equals 4t times (t minus 3) squared, differentiated to acceleration a equals 12 times (t minus 1) times (t minus 3). Integrating goes back up the chain with a constant each time.',
    caption: 'Differentiate to go down the chain; integrate, adding a constant, to go up.' },
  { name: '02-repeated-root', after: '## At rest does not always mean turning round', svg: touching(),
    alt: 'Velocity-time graph of v equals 4t times (t minus 3) squared for t from 0 to 4. It rises to 16 metres per second at t equals 1, falls to touch the time axis at t equals 3 without crossing it, then rises again.',
    caption: 'Worked example 1: v touches zero at t = 3 but never goes negative, so the particle does not turn round.' },
  { name: '03-speeding-slowing', after: '## Speeding up and slowing down', svg: speeding(),
    alt: 'Velocity-time graph of v equals (t minus 2) times (t minus 4) for t from 0 to 5, coloured by whether the speed is decreasing or increasing in each interval. The velocity is minus 1 at t equals 3.',
    caption: 'Worked example 2: speed falls on 0 to 2 and 3 to 4 (v and a opposite signs) and rises on 2 to 3 and after 4.' },
  { name: '04-displacement-distance', after: '## Displacement, distance and returning to O', svg: returning(),
    alt: 'Displacement-time graph of s equals t cubed minus 9 t squared plus 24 t for t from 0 to 5. The particle reaches 20 metres at t equals 2, falls back to 16 metres at t equals 4 and returns to 20 metres at t equals 5, so the distance is 28 metres and the displacement is 20 metres.',
    caption: 'Worked example 5: split at the sign changes of v; distance 20 + 4 + 4 = 28 m, displacement 20 m.' },
];
