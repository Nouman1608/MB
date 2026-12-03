// Figures for OxfordAQA A-level Mathematics 9660, M1.3 Forces and Newton's Laws.
// Numbers are the lesson's own: worked example 3 (50 kg crate, mu 0.4, R = 340 N, F = 136 N, a = 2.48),
// worked example 4 (4 kg parcel in a lift: 41.6, 39.2, 35.6 N; 18.9 m), worked example 5 (train: 0.6, 10 500, 21 000 N).
import { C, svg, t, arrow } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-mathematics-9660-m1-forces-and-newtons-laws';
const W = 900;

// ---------- 1. Crate with a vertical pull ----------
function crate() {
  const o = [];
  const cx = 450, cy = 300;
  o.push(rect(cx - 75, cy - 35, 150, 70, C.tealLight, C.tealDark, 3, 8));
  o.push(t(cx + 40, cy + 8, '50 kg', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(arrow(cx - 30, cy, cx - 30, cy - 136, { color: C.tealDark, marker: 'ahT', w: 4.5 }));
  o.push(t(cx - 40, cy - 146, 'R = 340 N', { size: 19, weight: 700, fill: C.tealDark, anchor: 'end' }));
  o.push(arrow(cx + 20, cy - 35, cx + 20, cy - 95, { color: C.olive, marker: 'ahO', w: 4.5 }));
  o.push(t(cx + 32, cy - 102, 'crane cable 150 N', { size: 19, weight: 700, fill: C.olive }));
  o.push(arrow(cx, cy + 35, cx, cy + 196, { color: C.ink, w: 4.5 }));
  o.push(t(cx + 14, cy + 200, 'weight = 490 N', { size: 19, weight: 700 }));
  o.push(arrow(cx + 75, cy, cx + 75 + 156, cy, { color: C.ink, w: 4.5 }));
  o.push(t(cx + 85, cy - 14, 'rope tension 260 N', { size: 19, weight: 700 }));
  o.push(arrow(cx - 75, cy, cx - 75 - 82, cy, { color: C.rust, marker: 'ahR', w: 4.5 }));
  o.push(t(cx - 85, cy + 30, 'friction F = 136 N', { size: 19, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(cx + 85, cy + 66, 'a = 2.48 m s⁻²  →', { size: 19, weight: 700, fill: C.muted }));
  const n = note(60, 560, 780, [
    'Vertical: R + 150 = 50 × 9.8, so R = 340 N (not 490 N). Then F = 0.4 × 340 = 136 N.',
    'Horizontal: 260 − 136 = 50a, so a = 2.48 m s⁻².',
    ['Any extra vertical force changes R, so using μmg automatically is wrong.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 560 + n.height + 40, 'Forces on the crate: find R first', o.join('\n'));
}

// ---------- 2. Lift in three stages ----------
function lift() {
  const o = [];
  const x0 = 120, y0 = 400, sx = 50, sy = 110;
  const X = (s) => x0 + s * sx, Y = (v) => y0 - v * sy;
  o.push(axes(x0, y0, 700, 300, 'time (s)', 'speed (m s⁻¹)'));
  o.push(`<polygon points="${X(0)},${Y(0)} ${X(3)},${Y(1.8)} ${X(11)},${Y(1.8)} ${X(13)},${Y(0)}" fill="${C.tealLight}" stroke="none"/>`);
  o.push(`<polyline points="${X(0)},${Y(0)} ${X(3)},${Y(1.8)} ${X(11)},${Y(1.8)} ${X(13)},${Y(0)}" fill="none" stroke="${C.tealDark}" stroke-width="5" stroke-linejoin="round"/>`);
  o.push(dash(X(3), Y(1.8), X(3), Y(0), C.muted), dash(X(11), Y(1.8), X(11), Y(0), C.muted), dash(X(0), Y(1.8), X(3), Y(1.8), C.muted));
  [[3, '3'], [11, '11'], [13, '13']].forEach(([s, l]) => o.push(t(X(s), y0 + 22, l, { size: 16, anchor: 'middle', fill: C.muted })));
  o.push(t(x0 - 12, Y(1.8) + 5, '1.8', { size: 16, anchor: 'end', fill: C.muted }));
  o.push(t(X(1.8), Y(0) - 14, 'Stage 1', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(X(7), Y(0) - 14, 'Stage 2: constant speed, 8 s', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(X(11.8), Y(0) - 14, 'Stage 3', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(X(1.5) - 10, Y(1.8) - 60, 'T = 41.6 N', { size: 19, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(X(7), Y(1.8) - 14, 'T = 39.2 N (= weight)', { size: 19, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(X(11.8), Y(1.8) - 60, 'T = 35.6 N', { size: 19, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(arrow(X(1.5) - 10, Y(1.8) - 48, X(1.5) - 10, Y(1.8) - 10, { color: C.rust, marker: 'ahR', w: 2.5 }));
  o.push(arrow(X(11.8), Y(1.8) - 48, X(11.8), Y(1.8) - 10, { color: C.rust, marker: 'ahR', w: 2.5 }));
  const n = note(60, 480, 780, [
    '4 kg parcel on a spring balance: the reading is the tension T, with up positive.',
    'Stage 1 (0.6 m s⁻² up): T = 4(9.8 + 0.6) = 41.6 N.   Stage 2: 39.2 N.   Stage 3 (0.9 m s⁻² down): 35.6 N.',
    'Total distance = area under the graph = 2.7 + 14.4 + 1.8 = 18.9 m.',
    ['The reading depends on the direction of the acceleration, not of the velocity.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 480 + n.height + 40, 'A lift in three stages', o.join('\n'));
}

// ---------- 3. Engine and two trucks ----------
function train() {
  const o = [];
  const y = 240, h = 80;
  const bodies = [
    { x: 60, w: 180, m: '15 000 kg', name: 'rear truck', res: 1500 },
    { x: 310, w: 180, m: '15 000 kg', name: 'front truck', res: 1500 },
    { x: 560, w: 200, m: '40 000 kg', name: 'engine', res: 4000 },
  ];
  bodies.forEach((b) => {
    o.push(rect(b.x, y, b.w, h, C.tealLight, C.tealDark, 3, 8));
    o.push(t(b.x + b.w / 2, y + 36, b.name, { size: 18, weight: 700, anchor: 'middle' }));
    o.push(t(b.x + b.w / 2, y + 62, b.m, { size: 16, anchor: 'middle', fill: C.muted }));
    const mx = b.x + b.w / 2;
    o.push(arrow(mx + 30, y + h + 40, mx - 50, y + h + 40, { color: C.rust, marker: 'ahR', w: 4 }));
    o.push(t(mx - 10, y + h + 70, `resistance ${b.res.toLocaleString('en-GB').replace(/,/g, ' ')} N`, { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  });
  o.push(line(240, y + 40, 310, y + 40, C.ink, 5), line(490, y + 40, 560, y + 40, C.ink, 5));
  o.push(t(275, y - 18, 'T₂ = 10 500 N', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(525, y - 18, 'T₁ = 21 000 N', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(arrow(760, y + 40, 850, y + 40, { color: C.tealDark, marker: 'ahT', w: 5 }));
  o.push(t(805, y + 12, 'driving', { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(805, y - 6, '49 000 N', { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(450, 150, 'a = 0.6 m s⁻² for the whole train', { size: 22, weight: 700, anchor: 'middle', fill: C.olive }));
  const n = note(60, 470, 780, [
    'Whole train: 49 000 − 4000 − 1500 − 1500 = 70 000a, so a = 0.6 m s⁻² (couplings are internal).',
    'Rear truck: T₂ − 1500 = 15 000 × 0.6, so T₂ = 10 500 N.',
    'Front truck: T₁ − T₂ − 1500 = 15 000 × 0.6, so T₁ = 21 000 N.',
    ['Start at the back: the rear truck has one unknown tension.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'Engine and two trucks: whole system first', o.join('\n'));
}

export const figures = [
  { name: '01-crate-vertical-pull', after: '## When the normal reaction is not mg', svg: crate(),
    alt: 'Force diagram of a 50 kg crate on a rough floor: weight 490 N down, normal reaction 340 N up, crane cable 150 N up, rope tension 260 N to the right and friction 136 N to the left, giving an acceleration of 2.48 m per second squared.',
    caption: 'Worked example 3: the 150 N upward pull reduces R to 340 N, so friction is 136 N, not 196 N.' },
  { name: '02-lift-three-stages', after: '## Lifts in several stages', svg: lift(),
    alt: 'Speed-time graph for a lift: accelerating at 0.6 metres per second squared for 3 seconds to 1.8 metres per second, constant speed for 8 seconds, then decelerating at 0.9 metres per second squared. Balance readings are 41.6 newtons, 39.2 newtons and 35.6 newtons. Total distance 18.9 metres.',
    caption: 'The balance reading in each stage and the distance from the area under the graph (18.9 m).' },
  { name: '03-train-tensions', after: '## Three bodies in a line', svg: train(),
    alt: 'An engine of mass 40 000 kg pulling two trucks of mass 15 000 kg each. Driving force 49 000 newtons, resistances 4000, 1500 and 1500 newtons, acceleration 0.6 metres per second squared, coupling tensions 21 000 newtons and 10 500 newtons.',
    caption: 'Whole system first for a, then one body at a time from the back to find each tension.' },
];
