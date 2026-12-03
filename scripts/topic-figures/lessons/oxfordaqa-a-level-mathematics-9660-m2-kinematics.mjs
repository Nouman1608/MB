// Figures for OxfordAQA A-level Mathematics 9660, M2.2 Kinematics.
// Numbers are the lesson's own: worked example 1 (v = 6 - 6e^(-0.5t), a(0) = 3, limit 6, s(4) = 13.6 m),
// worked example 2 (v = 8 - 2e^(0.5t), turns at t = 2 ln 4 = 2.77 s, 10.18 m, s(4) = 6.44 m, distance 13.9 m),
// worked example 3 (r = (t^2 + 1)i + (4t - t^2)j, v = 2i + 2j at t = 1, a = 2i - 2j, least speed 2 sqrt 2),
// worked example 4 (r = 5cos2t i + 5sin2t j, speed 10, a = -4r, |a| = 20).
import { C, svg, t, arrow } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-mathematics-9660-m2-kinematics';
const W = 900;
const pl = (pts, col, w = 5) => `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;

// ---------- 1. Approaching a limiting speed ----------
function limiting() {
  const o = [];
  const x0 = 130, y0 = 400, sx = 65, sy = 40;
  const X = (s) => x0 + s * sx, Y = (v) => y0 - v * sy;
  o.push(axes(x0, y0, 700, 290, 'time t (s)', 'velocity (m s⁻¹)'));
  const area = [[X(0), Y(0)]];
  for (let s = 0; s <= 4.0001; s += 0.1) area.push([X(s), Y(6 - 6 * Math.exp(-0.5 * s))]);
  area.push([X(4), Y(0)]);
  o.push(`<polygon points="${area.map((p) => p.join(',')).join(' ')}" fill="${C.tealLight}"/>`);
  const pts = [];
  for (let s = 0; s <= 10.0001; s += 0.1) pts.push([X(s), Y(6 - 6 * Math.exp(-0.5 * s))]);
  o.push(dash(x0, Y(6), X(10), Y(6), C.rust, 3));
  o.push(dash(X(0), Y(0), X(2), Y(6), C.olive, 3));
  o.push(pl(pts, C.tealDark));
  o.push(dash(X(4), Y(0), X(4), Y(6 - 6 * Math.exp(-2)), C.muted));
  o.push(t(x0 - 12, Y(6) + 5, '6', { size: 16, anchor: 'end', fill: C.muted }));
  [4, 8].forEach((s) => o.push(t(X(s), y0 + 24, String(s), { size: 16, anchor: 'middle', fill: C.muted })));
  o.push(t(X(10), Y(6) - 12, 'limit: 6 m s⁻¹', { size: 18, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(X(2) + 12, Y(6) - 12, 'gradient at t = 0: a = 3 m s⁻²', { size: 17, weight: 700, fill: C.olive }));
  o.push(t(X(2.3), Y(1.7), 'area to t = 4:', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(X(2.3), Y(1.0), 's = 13.6 m', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  const n = note(60, 470, 780, [
    'v = 6 − 6e^(−0.5t): a = dv/dt = 3e^(−0.5t), so a = 3 m s⁻² when t = 0.',
    'As t → ∞, e^(−0.5t) → 0, so v → 6 m s⁻¹.',
    ['s = 6t + 12e^(−0.5t) − 12: the constant is −12, not 0, even though the particle starts at O.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'Approaching a limiting speed', o.join('\n'));
}

// ---------- 2. Distance with a change of direction ----------
function distance() {
  const o = [];
  const x0 = 130, y0 = 400, sx = 150, sy = 22;
  const X = (s) => x0 + s * sx, Y = (m) => y0 - m * sy;
  o.push(axes(x0, y0, 700, 290, 'time t (s)', 'displacement s (m)'));
  const pts = [];
  for (let s = 0; s <= 4.0001; s += 0.04) pts.push([X(s), Y(8 * s - 4 * Math.exp(0.5 * s) + 4)]);
  o.push(pl(pts, C.tealDark));
  const tt = 2 * Math.log(4);
  o.push(dash(X(tt), y0, X(tt), Y(10.18), C.muted), dash(x0, Y(10.18), X(tt), Y(10.18), C.muted));
  o.push(dash(X(4), y0, X(4), Y(6.44), C.muted), dash(x0, Y(6.44), X(4), Y(6.44), C.muted));
  o.push(dot(X(tt), Y(10.18), C.mustard, 9), dot(X(4), Y(6.44), C.mustard, 9));
  o.push(t(x0 - 12, Y(10.18) + 5, '10.18', { size: 15, anchor: 'end', fill: C.muted }));
  o.push(t(x0 - 12, Y(6.44) + 5, '6.44', { size: 15, anchor: 'end', fill: C.muted }));
  o.push(t(X(tt), y0 + 24, '2.77', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(X(4), y0 + 24, '4', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(X(tt) - 20, Y(10.18) - 48, 'turns round: t = 2 ln 4 ≈ 2.77 s', { size: 18, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(X(tt) - 20, Y(10.18) - 26, 'v = 0, s ≈ 10.18 m', { size: 16, anchor: 'middle', fill: C.olive }));
  o.push(t(X(4) - 10, Y(6.44) + 38, 's(4) ≈ 6.44 m', { size: 17, weight: 700, anchor: 'end' }));
  const n = note(60, 480, 780, [
    'v = 8 − 2e^(0.5t) is zero when e^(0.5t) = 4, so t = 2 ln 4 ≈ 2.77 s: the particle reverses.',
    'Out: 10.18 m. Back: 10.18 − 6.44 = 3.74 m. Total distance 10.18 + 3.74 = 13.9 m (3 s.f.).',
    ['Integrating from 0 to 4 in one step gives the displacement, 6.44 m, not the distance.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 480 + n.height + 40, 'Distance when the direction changes', o.join('\n'));
}

// ---------- 3. Direction of motion and perpendicular v, a ----------
function path() {
  const o = [];
  const x0 = 110, y0 = 400, sx = 60, sy = 60;
  const X = (s) => x0 + s * sx, Y = (m) => y0 - m * sy;
  o.push(axes(x0, y0, 700, 300, 'x (m)', 'y (m)'));
  const pts = [];
  for (let s = 0; s <= 3.0001; s += 0.05) pts.push([X(s * s + 1), Y(4 * s - s * s)]);
  o.push(pl(pts, C.tealDark));
  const px = X(2), py = Y(3);
  o.push(arrow(px, py, px + 70, py - 70, { color: C.tealDark, marker: 'ahT', w: 5 }));
  o.push(arrow(px, py, px + 70, py + 70, { color: C.rust, marker: 'ahR', w: 5 }));
  o.push(dot(px, py, C.mustard, 9));
  o.push(t(px + 76, py - 94, 'v = 2i + 2j', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(px + 76, py - 72, '45° above the i direction', { size: 16, fill: C.tealDark }));
  o.push(t(px + 84, py + 84, 'a = 2i − 2j', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(px - 16, py - 16, 't = 1', { size: 17, weight: 700, anchor: 'end' }));
  o.push(t(420, 330, 'v · a = 2t(2) + (4 − 2t)(−2) = 8t − 8 = 0 at t = 1', { size: 18, weight: 700, anchor: 'start' }));
  o.push(t(420, 360, 'speed² = 4 + 4 = 8, so least speed 2√2 ≈ 2.83 m s⁻¹', { size: 17, fill: C.muted }));
  const n = note(60, 470, 780, [
    'r = (t² + 1)i + (4t − t²)j, so v = 2t i + (4 − 2t) j and a = 2i − 2j.',
    'Direction of motion comes from v: at t = 1, tan θ = 2/2 = 1.',
    ['d(speed²)/dt = 2 v · a, so the speed is stationary when v and a are perpendicular.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'Direction of motion and least speed', o.join('\n'));
}

// ---------- 4. Circular path ----------
function circle() {
  const o = [];
  const cx = 270, cy = 280, R = 150, th = 40 * Math.PI / 180;
  o.push(`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="4"/>`);
  const px = cx + R * Math.cos(th), py = cy - R * Math.sin(th);
  const nx = -Math.sin(th), ny = -Math.cos(th);
  o.push(arrow(cx + nx * 10, cy + ny * 10, px + nx * 10 - 5, py + ny * 10 + 4, { color: C.ink, w: 3.5 }));
  o.push(dot(cx, cy, C.mustard, 8));
  o.push(t(cx - 14, cy + 28, 'O', { size: 20, weight: 700, anchor: 'end' }));
  const vx = -Math.sin(th), vy = -Math.cos(th);
  o.push(arrow(px, py, px + vx * 110, py + vy * 110, { color: C.tealDark, marker: 'ahT', w: 5 }));
  o.push(arrow(px - nx * 10, py - ny * 10, px - nx * 10 - Math.cos(th) * 80, py - ny * 10 + Math.sin(th) * 80, { color: C.rust, marker: 'ahR', w: 5 }));
  o.push(dot(px, py, C.mustard, 9));
  o.push(t(cx + 60 + nx * 24, cy - 48 + ny * 24, 'r', { size: 22, weight: 700 }));
  o.push(t(px + vx * 110 - 12, py + vy * 110 - 12, 'v', { size: 22, weight: 700, fill: C.tealDark, anchor: 'end' }));
  o.push(t(px - Math.cos(th) * 80 + 4, py + Math.sin(th) * 80 + 30, 'a', { size: 22, weight: 700, fill: C.rust }));
  o.push(rect(520, 150, 330, 250, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(540, 186, 'r = 5 cos 2t i + 5 sin 2t j', { size: 18, weight: 700 }));
  o.push(t(540, 226, '|r| = 5: circle, radius 5, centre O', { size: 17 }));
  o.push(t(540, 262, '|v| = 10: constant speed', { size: 17, fill: C.tealDark, weight: 700 }));
  o.push(t(540, 298, 'r · v = 0: v at right angles to r', { size: 17 }));
  o.push(t(540, 334, 'a = −4r: towards O', { size: 17, fill: C.rust, weight: 700 }));
  o.push(t(540, 370, '|a| = 4 × 5 = 20 m s⁻²', { size: 17, fill: C.rust, weight: 700 }));
  const n = note(60, 480, 780, [
    '|r|² = 25cos²2t + 25sin²2t = 25, and |v|² = 100sin²2t + 100cos²2t = 100.',
    'v = −10 sin 2t i + 10 cos 2t j and a = −20 cos 2t i − 20 sin 2t j = −4r.',
    ['Agrees with uniform circular motion, a = rω² with ω = 2: 5 × 4 = 20.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 480 + n.height + 40, 'A circular path: constant speed, acceleration towards O', o.join('\n'));
}

export const figures = [
  { name: '01-limiting-speed', after: '### Worked example 1: approaching a limiting speed', svg: limiting(),
    alt: 'Velocity-time graph of v equals 6 minus 6 e to the power minus 0.5 t. The curve starts at zero with gradient 3 metres per second squared and approaches the horizontal line v equals 6 metres per second. The area under the curve up to t equals 4 is the displacement, 13.6 metres.',
    caption: 'Worked example 1: v approaches 6 m s⁻¹, the initial gradient is 3 m s⁻², and s(4) = 13.6 m.' },
  { name: '02-distance-reversal', after: '### Worked example 2: distance when the direction changes', svg: distance(),
    alt: 'Displacement-time graph of s equals 8t minus 4 e to the power 0.5t plus 4 for t from 0 to 4. The particle reaches a maximum of about 10.18 metres at t equals 2 ln 4, about 2.77 seconds, then returns to about 6.44 metres at t equals 4. The total distance is 13.9 metres.',
    caption: 'Worked example 2: the particle reverses at t = 2 ln 4, so distance (13.9 m) differs from displacement (6.44 m).' },
  { name: '03-direction-and-least-speed', after: '### Worked example 3: angle, perpendicularity and least speed', svg: path(),
    alt: 'Path of a particle with position vector r equals (t squared plus 1) i plus (4t minus t squared) j. At t equals 1 the velocity is 2i plus 2j, at 45 degrees above the i direction, and the acceleration is 2i minus 2j. They are perpendicular, so the speed is stationary: the least speed is 2 root 2.',
    caption: 'Worked example 3: at t = 1, v and a are perpendicular, so the speed is least (2√2 m s⁻¹).' },
  { name: '04-circular-path', after: '### Worked example 4', svg: circle(),
    alt: 'A particle with position vector 5 cos 2t i plus 5 sin 2t j moves on a circle of radius 5 centred on O. The velocity is tangent to the circle with constant speed 10 metres per second and the acceleration is minus 4r, directed towards O with magnitude 20 metres per second squared.',
    caption: 'Worked example 4: constant speed 10 m s⁻¹, velocity perpendicular to r, acceleration −4r towards O.' },
];
