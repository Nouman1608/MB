// Figures for OCR A Level Physics A (H556) 2.3 Nature of quantities.
// Numbers are the lesson's own: scalar/vector table and the 400 m lap, worked example 2 (5.0 km north then 3.0 km at 060 degrees:
// R = 7.0 km, 21.8 degrees east of north, bearing about 022), worked example 3 (20 m/s east, then 20 m/s 60 degrees north of east:
// |dv| = 20 m/s, 30 degrees west of north).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'ocr-a-level-physics-h556-nature-of-quantities';
const W = 900;
const rad = (d) => (d * Math.PI) / 180;

// ---------- 1. Scalars and vectors ----------
function scalarsVectors() {
  const o = [];
  const col = (x, title, fill, edge, items) => {
    o.push(panel(x, 100, 380, 285, '#ffffff', edge));
    o.push(t(x + 190, 140, title, { size: 23, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + 190, 164, title === 'Scalars' ? 'magnitude only' : 'magnitude and direction', { size: 16, anchor: 'middle', fill: C.muted }));
    items.forEach((s, i) => o.push(t(x + 28, 202 + i * 31, s, { size: 18 })));
  };
  col(60, 'Scalars', C.tealLight, C.tealDark, ['distance, speed', 'mass', 'time, temperature', 'energy, work, power', 'pressure, density', 'volume, charge']);
  col(460, 'Vectors', C.cream, C.rust, ['displacement, velocity', 'weight (and every other force)', 'acceleration', 'momentum', 'electric field strength,', 'gravitational field strength']);
  // runner on a lap
  o.push(rect(90, 440, 230, 110, '#e9edf0', C.ink, 4, 55));
  o.push(arrow(250, 440, 150, 440, { color: C.blue, w: 4 }));
  o.push(dot(205, 440, C.mustard, 9));
  o.push(t(205, 425, 'start = finish', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(205, 503, 'one lap', { size: 18, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(375, 473, 'distance travelled = 400 m', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(375, 513, 'displacement = zero', { size: 20, weight: 700, fill: C.rust }));
  const n = note(60, 580, 780, [
    'Scalars add arithmetically; vectors add tip to tail.',
    'Pressure is a scalar: it acts in all directions at a point in a fluid.',
    'Energy and work are scalars, even though work is calculated from force and displacement.',
    ['Current is treated as a scalar: currents at a junction add as numbers.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(580 + n.height + 40), 'Scalars and vectors', o.join('\n'));
}

// ---------- 2. Walker: tip-to-tail with the cosine and sine rules ----------
function walker() {
  const o = [];
  const s = 52, Ox = 380, Oy = 460;
  const A = [Ox, Oy - 5 * s];
  const B = [A[0] + 3 * s * Math.sin(rad(60)), A[1] - 3 * s * Math.cos(rad(60))];
  o.push(dash(Ox, Oy, Ox, Oy - 350, C.muted, 2));
  o.push(t(Ox - 8, Oy - 346, 'N', { size: 18, weight: 700, anchor: 'end', fill: C.muted }));
  o.push(arrow(Ox, Oy, A[0], A[1] + 4, { color: C.blue, w: 5 }));
  o.push(arrow(A[0], A[1], B[0] - 3, B[1] + 2, { color: C.tealDark, marker: 'ahT', w: 5 }));
  o.push(arrow(Ox, Oy, B[0] - 3, B[1] + 6, { color: C.rust, marker: 'ahR', w: 5 }));
  o.push(dot(Ox, Oy, C.mustard, 8));
  o.push(t(Ox - 18, (Oy + A[1]) / 2, '5.0 km due north', { size: 18, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(t(B[0] + 16, B[1] + 6, '3.0 km on a bearing of 060°', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(Ox + 70, 330, 'resultant R = 7.0 km', { size: 20, weight: 700, fill: C.rust }));
  // interior angle 120 deg at A
  const r = 38;
  o.push(path(`M${A[0]} ${A[1] + r} A${r} ${r} 0 0 0 ${A[0] + r * Math.sin(rad(60))} ${A[1] - r * Math.cos(rad(60))}`, { stroke: C.ink, w: 2.5 }));
  o.push(t(A[0] + 44, A[1] + 24, '120°', { size: 17, weight: 700 }));
  // alpha at O
  const ra = 80;
  o.push(path(`M${Ox} ${Oy - ra} A${ra} ${ra} 0 0 1 ${Ox + ra * Math.sin(rad(21.8))} ${Oy - ra * Math.cos(rad(21.8))}`, { stroke: C.ink, w: 2.5 }));
  o.push(t(Ox + 56, Oy - 82, 'α = 21.8°', { size: 17, weight: 700 }));
  const n = note(60, 490, 780, [
    'Interior angle between the legs, tip to tail: 180° − 60° = 120°.',
    'R² = 5.0² + 3.0² − 2(5.0)(3.0) cos 120° = 49, so R = 7.0 km.',
    'Sine rule: sin α ÷ 3.0 = sin 120° ÷ 7.0, so α = 21.8° east of north.',
    ['The resultant displacement is 7.0 km on a bearing of about 022°.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(490 + n.height + 40), 'Adding vectors tip to tail: a walker', o.join('\n'));
}

// ---------- 3. Subtracting vectors: change in velocity ----------
function subtract() {
  const o = [];
  const Ox = 450, Oy = 340, L = 200;
  const U = [Ox + L, Oy];
  const V = [Ox + L * Math.cos(rad(60)), Oy - L * Math.sin(rad(60))];
  const Wp = [V[0] - L, V[1]];
  o.push(dash(Ox, Oy, Ox, Oy - 120, C.muted, 2));
  o.push(t(Ox + 8, Oy - 114, 'north', { size: 16, weight: 700, fill: C.muted }));
  o.push(arrow(Ox, Oy, U[0] - 3, U[1], { color: C.blue, w: 5 }));
  o.push(arrow(Ox, Oy, V[0] - 2, V[1] + 3, { color: C.tealDark, marker: 'ahT', w: 5 }));
  o.push(arrow(V[0], V[1], Wp[0] + 3, Wp[1], { color: C.muted, w: 4, dash: '10 7' }));
  o.push(arrow(Ox, Oy, Wp[0] + 3, Wp[1] + 5, { color: C.rust, marker: 'ahR', w: 6 }));
  o.push(dash(U[0], U[1] - 4, V[0] + 4, V[1] + 8, C.rust, 2.5));
  o.push(dot(Ox, Oy, C.mustard, 8));
  o.push(t((Ox + U[0]) / 2, Oy + 32, 'u = 20 m s⁻¹, east', { size: 18, weight: 700, fill: C.blue, anchor: 'middle' }));
  o.push(t(V[0] + 72, (Oy + V[1]) / 2 - 20, 'v = 20 m s⁻¹,', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(V[0] + 72, (Oy + V[1]) / 2 + 2, '60° north of east', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t((V[0] + Wp[0]) / 2, V[1] - 14, '−u: 20 m s⁻¹ west', { size: 17, weight: 700, fill: C.muted, anchor: 'middle' }));
  o.push(t(Wp[0] - 8, (Oy + Wp[1]) / 2 + 20, 'Δv = v − u', { size: 21, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(Wp[0] - 8, (Oy + Wp[1]) / 2 + 44, '20 m s⁻¹', { size: 18, weight: 700, fill: C.rust, anchor: 'end' }));
  const r = 52;
  o.push(path(`M${Ox + r} ${Oy} A${r} ${r} 0 0 0 ${Ox + r * Math.cos(rad(60))} ${Oy - r * Math.sin(rad(60))}`, { stroke: C.ink, w: 2.5 }));
  o.push(t(Ox + 62, Oy - 14, '60°', { size: 17, weight: 700 }));
  const r2 = 90;
  o.push(path(`M${Ox} ${Oy - r2} A${r2} ${r2} 0 0 0 ${Ox - r2 * Math.sin(rad(30))} ${Oy - r2 * Math.cos(rad(30))}`, { stroke: C.ink, w: 2.5 }));
  o.push(t(Ox - 30, Oy - 106, '30°', { size: 17, weight: 700, anchor: 'end' }));
  const n = note(60, 410, 780, [
    'a − b = a + (−b): reverse u, then add v and −u tip to tail.',
    '|Δv|² = 20² + 20² − 2(20)(20) cos 60° = 400, so |Δv| = 20 m s⁻¹.',
    'The triangle is equilateral, so Δv points 30° west of north.',
    ['The speed did not change, but the velocity did, so the car accelerated.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(410 + n.height + 40), 'Subtracting vectors: a change in velocity', o.join('\n'));
}

// ---------- 4. Resolving a vector, and a slope ----------
function resolve() {
  const o = [];
  // left: F at theta
  const Ox = 90, Oy = 330, Fl = 240, th = 35;
  const T = [Ox + Fl * Math.cos(rad(th)), Oy - Fl * Math.sin(rad(th))];
  o.push(t(230, 108, 'Resolving F', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(arrow(Ox, Oy, Ox + 330, Oy, { color: C.muted, w: 2.5 }));
  o.push(t(Ox + 336, Oy + 6, 'x', { size: 17, weight: 700, fill: C.muted }));
  o.push(arrow(Ox, Oy, T[0] - 2, T[1] + 2, { color: C.ink, w: 5 }));
  o.push(dash(T[0], T[1], T[0], Oy, C.rust, 2.5));
  o.push(arrow(Ox, Oy + 26, T[0], Oy + 26, { color: C.blue, w: 4 }));
  o.push(arrow(T[0] + 26, Oy, T[0] + 26, T[1] + 4, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(t(Ox + 130, Oy + 58, 'Fx = F cos θ', { size: 19, weight: 700, fill: C.blue, anchor: 'middle' }));
  o.push(t(T[0] + 40, (Oy + T[1]) / 2 + 6, 'Fy = F sin θ', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(Ox + 80, T[1] + 30, 'F', { size: 22, weight: 700 }));
  o.push(path(`M${Ox + 60} ${Oy} A60 60 0 0 0 ${Ox + 60 * Math.cos(rad(th))} ${Oy - 60 * Math.sin(rad(th))}`, { stroke: C.ink, w: 2.5 }));
  o.push(t(Ox + 70, Oy - 12, 'θ', { size: 19, weight: 700 }));
  // right: slope
  const A = [500, 360], Bq = [840, 360], th2 = 30;
  const Cq = [840, 360 - 340 * Math.tan(rad(th2))];
  o.push(t(680, 108, 'Weight W on a slope', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(`<polygon points="${A[0]},${A[1]} ${Bq[0]},${Bq[1]} ${Cq[0]},${Cq[1]}" fill="${C.sand}" stroke="${C.ink}" stroke-width="3"/>`);
  const ux = Math.cos(rad(th2)), uy = -Math.sin(rad(th2)), nx = -Math.sin(rad(th2)), ny = -Math.cos(rad(th2));
  const c = [A[0] + 0.55 * 340 / Math.cos(rad(th2)) * ux, A[1] + 0.55 * 340 / Math.cos(rad(th2)) * uy];
  const pts = [[-30, 0], [30, 0], [30, 40], [-30, 40]].map(([a, b]) => `${(c[0] + a * ux + b * nx).toFixed(1)},${(c[1] + a * uy + b * ny).toFixed(1)}`).join(' ');
  o.push(`<polygon points="${pts}" fill="${C.teal}" stroke="${C.ink}" stroke-width="3"/>`);
  const b = [c[0] + 20 * nx, c[1] + 20 * ny];
  const Wl = 130;
  o.push(arrow(b[0], b[1], b[0], b[1] + Wl, { color: C.ink, w: 5 }));
  const dn = [-ux, -uy]; // down the slope
  o.push(arrow(b[0], b[1], b[0] + dn[0] * Wl * Math.sin(rad(th2)), b[1] + dn[1] * Wl * Math.sin(rad(th2)), { color: C.blue, w: 4 }));
  o.push(arrow(b[0], b[1], b[0] - nx * Wl * Math.cos(rad(th2)), b[1] - ny * Wl * Math.cos(rad(th2)), { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(t(b[0] + 8, b[1] + Wl + 22, 'W', { size: 22, weight: 700 }));
  o.push(t(b[0] - 120, b[1] + 18, 'W sin θ', { size: 18, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(t(b[0] + 62, b[1] + 100, 'W cos θ', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(b[0] - 120, b[1] + 38, 'down the slope', { size: 15, fill: C.blue, anchor: 'end' }));
  o.push(t(b[0] + 62, b[1] + 120, 'into the slope', { size: 15, fill: C.rust }));
  o.push(path(`M${A[0] + 70} ${A[1]} A70 70 0 0 0 ${A[0] + 70 * Math.cos(rad(th2))} ${A[1] - 70 * Math.sin(rad(th2))}`, { stroke: C.ink, w: 2.5 }));
  o.push(t(A[0] + 82, A[1] - 12, 'θ', { size: 19, weight: 700 }));
  const n = note(60, 430, 780, [
    'The component next to the angle uses cos; the one opposite uses sin.',
    'If the angle is given from the vertical, the vertical component is F cos θ.',
    ['Several vectors: resolve each, add the x and y components, then R = √(Σx² + Σy²).', { fill: C.tealDark }],
    'Example: 10 N, 6.0 N and 8.0 N at 225° give R = 4.36 N at 4.5° above +x.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(430 + n.height + 40), 'Resolving vectors into components', o.join('\n'));
}

export const figures = [
  { name: '01-scalars-and-vectors', after: '## Scalars and vectors (2.3.1(a))', svg: scalarsVectors(),
    alt: 'Two columns: scalars (distance, speed, mass, time, temperature, energy, work, power, pressure, density, volume, charge) and vectors (displacement, velocity, weight and every other force, acceleration, momentum, electric and gravitational field strength). A runner completing one lap of a 400 metre track has travelled a distance of 400 metres but a displacement of zero.',
    caption: 'Scalars have magnitude only; vectors also have direction.' },
  { name: '02-walker-tip-to-tail', after: '## Adding vectors (2.3.1(b)-(c))', svg: walker(),
    alt: 'Vector triangle for a walker who goes 5.0 kilometres due north and then 3.0 kilometres on a bearing of 060 degrees. The interior angle between the legs is 120 degrees, the resultant is 7.0 kilometres, and it lies 21.8 degrees east of north.',
    caption: 'Vectors add tip to tail; the resultant joins the start to the finish.' },
  { name: '03-change-in-velocity', after: '## Subtracting vectors', svg: subtract(),
    alt: 'Vector diagram for a car travelling at 20 metres per second east and then 20 metres per second at 60 degrees north of east. Adding the reverse of u to v gives a change in velocity of 20 metres per second pointing 30 degrees west of north, because the triangle is equilateral.',
    caption: 'To find v − u, add v and the reverse of u.' },
  { name: '04-resolving-components', after: '## Resolving vectors (2.3.1(d))', svg: resolve(),
    alt: 'Left: a vector F at angle theta to the x-axis resolved into Fx = F cos theta and Fy = F sin theta. Right: a block on a slope inclined at theta, with its weight W resolved into W sin theta down the slope and W cos theta into the slope.',
    caption: 'Next to the angle use cos; opposite the angle use sin.' },
];
