// Cambridge IGCSE Mathematics 0580 4.7 circle theorems II: the notes' worked reminder (r = 15 cm, chord 9 cm from the centre).
import { C, S, fig, t, circle, line, dash, rightMark, steps, ck, near, dist, halo, label, along } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'igcse-mathematics-0580-circle-theorems-ii';
export const needles = ['15 cm', '9 cm from the centre'];
const r = 15, d = 9, half = Math.sqrt(r * r - d * d); ck(half, 12);
const k = 10, cx = 230, cy = 330;
const O = [cx, cy], A = [cx - half * k, cy - d * k], B = [cx + half * k, cy - d * k], M = [cx, cy - d * k];
near(dist(O, A), r * k, 1e-6); near(dist(O, B), r * k, 1e-6); near(dist(O, M), d * k, 1e-6); near(dist(A, B), 24 * k, 1e-6);
const o = [];
o.push(circle(cx, cy, r * k, C.tealLight, C.ink, 4));
o.push(line(A[0], A[1], B[0], B[1], C.ink, 4));
o.push(line(O[0], O[1], A[0], A[1], C.tealDark, 3));
o.push(dash(O[0], O[1], M[0], M[1], C.rust, 3));
o.push(rightMark(M, A, O, 14));
o.push(`<circle cx="${cx}" cy="${cy}" r="5" fill="${C.ink}"/>`);
o.push(label(O[0] + 16, O[1] + 18, 'O', { size: 22 }));
o.push(label(A[0] - 18, A[1] - 8, 'A', { size: 22 }));
o.push(label(B[0] + 18, B[1] - 8, 'B', { size: 22 }));
o.push(label(M[0], M[1] - 28 + 0, 'M', { size: 22 }));
o.push(halo(M[0] + 12, (M[1] + O[1]) / 2 + 6, '9 cm', { size: 19, weight: 700, fill: C.rust }));
o.push(halo((A[0] + M[0]) / 2 - 20, M[1] + 30, '12 cm', { size: 19, weight: 700 }));
o.push(along(A, O, 'r = 15 cm', 20, M, { fill: C.tealDark }));
o.push(steps(470, 140, 400, 'Radius 15, chord 9 from O', [
  'OM = 9 cm, OA = 15 cm', ['half-chord = √(15² − 9²)', {}], ['= √(225 − 81) = √144 = 12 cm', {}], ['chord = 24 cm', { weight: 700, fill: C.rust }],
  ['M is the foot of the perpendicular from O,', { size: 16, fill: C.muted }], ['so it is the midpoint of the chord.', { size: 16, fill: C.muted }],
], { size: 20 }).svg);
export const figures = [fig('01-chord-distance-from-centre', '## Property 1: the perpendicular bisector of a chord passes through the centre',
  S(520, 'Chord, radius and distance from the centre', o.join('\n')),
  'A circle with centre O, radius 15 centimetres, and a chord AB 9 centimetres from the centre. The perpendicular OM to the chord is 9 centimetres, half the chord AM is 12 centimetres, so the chord AB is 24 centimetres.',
  'A chord 9 cm from the centre of a circle of radius 15 cm: half-chord = √(15² − 9²) = 12 cm, so the chord is 24 cm.')];
