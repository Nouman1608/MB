// Cambridge O Level Mathematics 4024 scale drawings: ship sails 12 km on 040° then 9 km on 130° (notes example), finish 15 km on 076.9°.
import { assert, C, svg, panel, t, arrow, circle, arc, pol, rad, deg, dist, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-scale-drawings';
export const notesAfter = '### Example';
export const needles = ['12 km on 040', '9 km on 130', '076.9'];

const km = 24, S = [110, 470];
const P = (p, d, b) => [p[0] + d * km * Math.sin(rad(b)), p[1] - d * km * Math.cos(rad(b))];
const T = P(S, 12, 40), F = P(T, 9, 130);
assert.ok(near(dist(S, F) / km, 15, 1e-9));
const bF = deg(Math.atan2(F[0] - S[0], S[1] - F[1])); assert.equal(bF.toFixed(1), '76.9');
assert.equal(((40 + 180) - 130), 90); assert.ok(near(deg(Math.atan(9 / 12)), 36.87, 0.01)); assert.equal((40 + deg(Math.atan(9 / 12))).toFixed(1), '76.9');
const o = [];
for (const p of [S, T]) { o.push(arrow(p[0], p[1], p[0], p[1] - 110, { color: C.muted, w: 2.5 })); o.push(t(p[0] - 8, p[1] - 118, 'N', { size: 18, weight: 700, fill: C.muted })); }
o.push(`<path d="M${S[0]},${S[1]} L${T[0].toFixed(1)},${T[1].toFixed(1)} L${F[0].toFixed(1)},${F[1].toFixed(1)}" fill="none" stroke="${C.blue}" stroke-width="5" stroke-linejoin="round"/>`);
o.push(`<line x1="${S[0]}" y1="${S[1]}" x2="${F[0].toFixed(1)}" y2="${F[1].toFixed(1)}" stroke="${C.rust}" stroke-width="4" stroke-dasharray="9 7"/>`);
o.push(arc(S[0], S[1], 56, 90 - 40, 90, C.blue, 3));
o.push(t(S[0] - 12, S[1] - 50, '040°', { size: 18, weight: 700, fill: C.blue, anchor: 'end' }));
o.push(arc(T[0], T[1], 56, 90 - 130, 90, C.blue, 3));
o.push(t(T[0] + 62, T[1] + 34, '130°', { size: 18, weight: 700, fill: C.blue }));
for (const [p, n, dx, dy, a] of [[S, 'start', -14, 26, 'end'], [T, 'turn', -16, 6, 'end'], [F, 'finish', 14, 8, 'start']]) { o.push(`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="7" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`); o.push(t((p[0] + dx).toFixed(1), (p[1] + dy).toFixed(1), n, { size: 18, weight: 700, anchor: a })); }
o.push(t((S[0] + T[0]) / 2 - 22, (S[1] + T[1]) / 2 + 8, '12 km', { size: 20, weight: 700, fill: C.blue, anchor: 'end' }));
o.push(t((T[0] + F[0]) / 2 + 22, (T[1] + F[1]) / 2 - 8, '9 km', { size: 20, weight: 700, fill: C.blue }));
o.push(t((S[0] + F[0]) / 2 - 10, (S[1] + F[1]) / 2 + 34, '15 km', { size: 20, weight: 700, fill: C.rust, anchor: 'middle' }));
o.push(panel(60, 540, 780, 210));
o.push(t(90, 585, 'A ship sails 12 km on 040° and then 9 km on 130°', { size: 22, weight: 700 }));
o.push(t(90, 625, 'Angle at the turning point = (040° + 180°) − 130° = 90°', { size: 20 }));
o.push(t(90, 660, 'Distance from start = √(12² + 9²) = 15 km', { size: 20 }));
o.push(t(90, 695, 'Bearing of finish from start = 040° + tan⁻¹(9/12) = 040° + 36.9° = 076.9°', { size: 20, weight: 700, fill: C.tealDark }));
o.push(t(90, 732, 'Lengths and angles are drawn in proportion.', { size: 16, fill: C.muted }));
export const figures = [fig('01-ship-bearings', '## Bearings in a triangle',
  svg(W, 780, 'A bearings problem', o.join('\n'), 'North lines at each point; bearings measured clockwise from north'),
  'A path drawn to scale: a ship sails 12 km on bearing 040 degrees to a turning point, then 9 km on bearing 130 degrees. North lines are drawn at the start and the turning point. A dashed line of 15 km joins the start to the finish, on a bearing of 076.9 degrees.',
  'A ship sails 12 km on 040° then 9 km on 130°: the angle at the turning point is 90°, the distance from the start is 15 km and the bearing of the finish from the start is 076.9°.')];
