// Figures for OxfordAQA A-level Mathematics 9660, M1.1 Motion in a straight line with constant acceleration.
// Numbers are the lesson's own: v-t graph derivation; worked example 1 (P: s = 16t, Q: s = t^2, meet at t = 16, 256 m, gap 64 m at t = 8);
// worked example 2 (lift 2.4 m/s, 2 s + 12.5 s + 3 s, 36 m); worked example 4 (s = 14.7t - 4.9t^2, sea at -39.2, t = 4.70, above 9.8 m from t = 1 to 2).
import { C, svg, t, arrow } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-mathematics-9660-m1-motion-constant-acceleration';
const W = 900;
const pl = (pts, col, w = 5) => `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;

// ---------- 1. Where the equations come from ----------
function derivation() {
  const o = [];
  const x0 = 140, y0 = 380, tw = 480, uy = y0 - 90, vy = y0 - 220;
  o.push(axes(x0, y0, 600, 270, 'time t', 'velocity'));
  o.push(`<polygon points="${x0},${y0} ${x0},${uy} ${x0 + tw},${uy} ${x0 + tw},${y0}" fill="${C.teal}"/>`);
  o.push(`<polygon points="${x0},${uy} ${x0 + tw},${uy} ${x0 + tw},${vy}" fill="${C.cream}"/>`);
  o.push(line(x0, uy, x0 + tw, vy, C.tealDark, 5));
  o.push(dash(x0 + tw, vy, x0 + tw, y0, C.muted), dash(x0, vy, x0 + tw, vy, C.muted), dash(x0, uy, x0 + tw, uy, C.muted));
  o.push(dot(x0, uy, C.mustard, 8), dot(x0 + tw, vy, C.mustard, 8));
  o.push(t(x0 - 14, uy + 6, 'u', { size: 22, weight: 700, anchor: 'end' }));
  o.push(t(x0 - 14, vy + 6, 'v', { size: 22, weight: 700, anchor: 'end' }));
  o.push(t(x0 + tw, y0 + 26, 't', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(x0 + tw / 2, y0 - 36, 'ut', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(x0 + tw * 0.68, uy - 26, '½at²', { size: 22, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(x0 + 70, uy - 70, 'gradient = a', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(x0 + 70, uy - 70 + 0, '', { size: 1 }));
  const n = note(60, 440, 780, [
    'Gradient = acceleration: a = (v − u)/t, so v = u + at.',
    'Area of the trapezium = displacement: s = ½(u + v)t.',
    'Rectangle + triangle: s = ut + ½at².   Using u = v − at instead: s = vt − ½at².',
    ['Eliminating t gives v² = u² + 2as. The graph is the safest way to plan a multi-stage problem.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 440 + n.height + 40, 'Where the constant acceleration equations come from', o.join('\n'));
}

// ---------- 2. Two particles ----------
function twoParticles() {
  const o = [];
  const x0 = 110, y0 = 440, sx = 40, sy = 0.85;
  const X = (s) => x0 + s * sx, Y = (m) => y0 - m * sy;
  o.push(axes(x0, y0, 740, 310, 'time (s)', 'distance from O (m)'));
  for (const s of [0, 4, 8, 12, 16]) o.push(t(X(s), y0 + 22, String(s), { size: 15, anchor: 'middle', fill: C.muted }));
  const Q = [];
  for (let s = 0; s <= 18.001; s += 0.5) Q.push([X(s), Y(s * s)]);
  o.push(line(X(0), Y(0), X(18), Y(288), C.tealDark, 5));
  o.push(pl(Q, C.rust));
  o.push(dash(X(8), y0, X(8), Y(128), C.muted));
  o.push(line(X(8), Y(128), X(8), Y(64), C.ink, 5));
  o.push(t(X(8) + 12, Y(22), 'greatest gap 64 m at t = 8', { size: 16, weight: 700 }));
  o.push(dash(X(16), y0, X(16), Y(256), C.muted), dash(x0, Y(256), X(16), Y(256), C.muted));
  o.push(dot(X(16), Y(256), C.mustard, 9));
  o.push(t(x0 - 10, Y(256) + 5, '256', { size: 15, anchor: 'end', fill: C.muted }));
  o.push(t(X(16) - 14, Y(256) - 16, 'Q catches P: t = 16, 256 m', { size: 17, weight: 700, anchor: 'end' }));
  o.push(line(160, 180, 200, 180, C.tealDark, 5), t(210, 186, 'P: s = 16t (constant 16 m s⁻¹)', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(line(160, 212, 200, 212, C.rust, 5), t(210, 218, 'Q: s = t² (from rest, a = 2 m s⁻²)', { size: 17, weight: 700, fill: C.rust }));
  const n = note(60, 500, 780, [
    'Both displacements measured from O after t seconds: P: s = 16t, Q: s = t².',
    'Equal speeds when 2t = 16, so t = 8 s. Q catches P when t² = 16t, so t = 16 s.',
    ['The gap grows while P is faster and shrinks once Q is faster: greatest at equal speeds.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 500 + n.height + 40, 'Two particles: meeting and greatest gap', o.join('\n'));
}

// ---------- 3. Stone thrown up from a cliff ----------
function cliff() {
  const o = [];
  const x0 = 170, zy = 200, sx = 120, sy = 6.5;
  const X = (s) => x0 + s * sx, Y = (m) => zy - m * sy;
  o.push(arrow(x0, Y(-45), x0, 100, { color: C.ink, w: 3 }));
  o.push(arrow(x0 - 10, zy, 820, zy, { color: C.ink, w: 3 }));
  o.push(t(x0 + 16, 112, 'displacement s (m)', { size: 17, weight: 700, anchor: 'start' }));
  o.push(t(820, zy - 14, 'time (s)', { size: 17, weight: 700, anchor: 'end' }));
  const pts = [];
  for (let s = 0; s <= 4.7001; s += 0.05) pts.push([X(s), Y(14.7 * s - 4.9 * s * s)]);
  o.push(pl(pts, C.tealDark));
  o.push(dash(x0, Y(9.8), X(2), Y(9.8), C.muted), dash(X(1), Y(9.8), X(1), zy, C.muted), dash(X(2), Y(9.8), X(2), zy, C.muted));
  o.push(dot(X(1), Y(9.8), C.mustard, 8), dot(X(2), Y(9.8), C.mustard, 8));
  o.push(t(x0 - 12, Y(9.8) + 5, '9.8', { size: 15, anchor: 'end', fill: C.muted }));
  o.push(t(x0 - 12, zy + 5, '0', { size: 15, anchor: 'end', fill: C.muted }));
  o.push(t(X(1), zy + 22, '1', { size: 15, anchor: 'middle', fill: C.muted }), t(X(2), zy + 22, '2', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(line(X(1), zy + 38, X(2), zy + 38, C.olive, 4));
  o.push(t(X(1.5), zy + 62, 'above 9.8 m for 1 s', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(dash(x0, Y(-39.2), X(4.7), Y(-39.2), C.muted));
  o.push(dot(X(4.7), Y(-39.2), C.mustard, 9));
  o.push(t(x0 - 12, Y(-39.2) + 5, '−39.2', { size: 15, anchor: 'end', fill: C.muted }));
  o.push(t(x0 + 10, Y(-39.2) + 26, 'sea level', { size: 17, weight: 700, fill: C.muted }));
  o.push(t(X(4.7) + 14, Y(-39.2) - 6, 't = 4.70 s', { size: 17, weight: 700 }));
  o.push(t(X(4.7) + 14, Y(-39.2) + 16, '31.4 m s⁻¹ down', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(X(2.9), Y(10) , 's = 14.7t − 4.9t²', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(X(2.9), Y(10) + 24, 'cliff top is s = 0', { size: 15, fill: C.muted }));
  const n = note(60, 520, 780, [
    'Up positive, a = −9.8, u = 14.7, cliff 39.2 m above the sea, so the sea is at s = −39.2.',
    '−39.2 = 14.7t − 4.9t² gives t² − 3t − 8 = 0, so t = (3 + √41)/2 = 4.70 s (reject the negative root).',
    ['Two positive roots (t = 1 and t = 2 at 9.8 m) are the up and down times at that height.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 520 + n.height + 40, 'A stone thrown up from a cliff: displacement against time', o.join('\n'));
}

// ---------- 4. Lift with an unknown stage ----------
function liftJourney() {
  const o = [];
  const x0 = 110, y0 = 380, sx = 40, sy = 90;
  const X = (s) => x0 + s * sx, Y = (v) => y0 - v * sy;
  o.push(axes(x0, y0, 740, 290, 'time (s)', 'speed (m s⁻¹)'));
  const P = [[0, 0], [2, 2.4], [14.5, 2.4], [17.5, 0]];
  o.push(`<polygon points="${P.map(([s, v]) => `${X(s)},${Y(v)}`).join(' ')}" fill="${C.tealLight}"/>`);
  o.push(pl(P.map(([s, v]) => [X(s), Y(v)]), C.tealDark));
  o.push(dash(X(2), Y(2.4), X(2), y0, C.muted), dash(X(14.5), Y(2.4), X(14.5), y0, C.muted), dash(x0, Y(2.4), X(2), Y(2.4), C.muted));
  o.push(t(x0 - 12, Y(2.4) + 5, '2.4', { size: 16, anchor: 'end', fill: C.muted }));
  [[2, '2'], [14.5, '14.5'], [17.5, '17.5']].forEach(([s, l]) => o.push(t(X(s), y0 + 22, l, { size: 15, anchor: 'middle', fill: C.muted })));
  o.push(t(X(1.1), Y(0) - 14, '2.4 m', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(X(8.25), Y(1.2), '30 m', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(X(15.9), Y(0) - 14, '3.6 m', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(X(1) - 4, Y(2.4) - 30, '1.2 m s⁻² for 2 s', { size: 15, weight: 700, anchor: 'start', fill: C.rust }));
  o.push(t(X(8.25), Y(2.4) - 12, 'constant speed: 30 ÷ 2.4 = 12.5 s', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(X(16.1), Y(2.4) - 30, '0.8 m s⁻²', { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(X(16.1), Y(2.4) - 12, 'for 3 s', { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
  const n = note(60, 450, 780, [
    'Total distance 36 m fixes the unknown middle stage: 36 − 2.4 − 3.6 = 30 m.',
    'Stage 1: 2.4 ÷ 1.2 = 2 s. Stage 3: 2.4 ÷ 0.8 = 3 s. Total time = 2 + 12.5 + 3 = 17.5 s.',
    ['Sketch the velocity–time graph first: a trapezium whose area is the total distance.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 450 + n.height + 40, 'A journey with an unknown stage', o.join('\n'));
}

export const figures = [
  { name: '01-vt-graph-derivation', after: '## Where the equations come from', svg: derivation(),
    alt: 'Velocity-time graph from (0, u) to (t, v). The gradient is the acceleration a. The area under the line is the displacement s, split into a rectangle ut and a triangle half a t squared, giving s equals ut plus half a t squared.',
    caption: 'Gradient gives v = u + at; area gives s = ½(u + v)t = ut + ½at².' },
  { name: '02-two-particles', after: '## Worked example 1: two particles on the same line', svg: twoParticles(),
    alt: 'Distance-time graph for car P with s equal to 16t and car Q with s equal to t squared. Q catches P at t equals 16 seconds, 256 metres from O. The gap is greatest at t equals 8 seconds, where it is 64 metres.',
    caption: 'Worked example 1: Q catches P at t = 16 s, 256 m from O; the greatest gap is 64 m at t = 8 s.' },
  { name: '03-cliff-stone', after: '## Vertical motion that starts above the ground', svg: cliff(),
    alt: 'Displacement-time graph of a stone thrown upwards at 14.7 metres per second from a cliff top 39.2 metres above the sea. It is above 9.8 metres between t equals 1 and t equals 2 seconds and reaches the sea, at s equal to minus 39.2, at 4.70 seconds.',
    caption: 'Worked example 4: s = 14.7t − 4.9t². The sea is at s = −39.2, reached at t = 4.70 s.' },
  { name: '04-lift-journey', after: '## Worked example 2: a journey with an unknown stage', svg: liftJourney(),
    alt: 'Velocity-time trapezium for a lift: accelerating at 1.2 metres per second squared for 2 seconds to 2.4 metres per second, constant speed for 12.5 seconds, decelerating at 0.8 metres per second squared for 3 seconds. Areas 2.4, 30 and 3.6 metres total 36 metres.',
    caption: 'Worked example 2: the 36 m total fixes the middle stage at 30 m, so 12.5 s.' },
];
