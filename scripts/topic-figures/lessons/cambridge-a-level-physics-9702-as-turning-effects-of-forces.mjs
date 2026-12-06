import { C, svg, panel, t, rt, ray, dash, dot, line, make, rect, poly } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-turning-effects-of-forces');
export { slug, figures };
{
  let b = panel(30, 100, 840, 440);
  b += t(450, 138, 'Moment of a force at an angle to the spanner', { size: 19, weight: 700, anchor: 'middle' });
  const O = [200, 330], Pp = [500, 330], th = 70 * Math.PI / 180, u = [Math.cos(th), -Math.sin(th)];
  const foot = [Pp[0] + u[0] * (-300 * u[0]), Pp[1] + u[1] * (-300 * u[0])];
  b += dash(Pp[0], Pp[1], foot[0], foot[1], C.muted, 2.5) + dash(O[0], O[1], foot[0], foot[1], C.blue, 2.5);
  b += rect(O[0], 318, 300, 24, C.sand, C.olive, 3) + dot(O[0], O[1], C.mustard, 9);
  b += t(O[0], O[1] + 40, 'pivot', { size: 15, weight: 700, anchor: 'middle' });
  b += dash(Pp[0] + 4, Pp[1], 630, Pp[1], C.muted, 2);
  b += ray(Pp[0], Pp[1], Pp[0] + 150 * u[0], Pp[1] + 150 * u[1], C.rust, 5.5) + t(Pp[0] + 150 * u[0] + 14, Pp[1] + 150 * u[1] + 6, 'F = 60 N', { size: 18, weight: 700, fill: C.rust });
  const arc = []; for (let a = 0; a <= 70; a += 5) arc.push([Pp[0] + 70 * Math.cos(a * Math.PI / 180), Pp[1] - 70 * Math.sin(a * Math.PI / 180)]);
  b += poly(arc, C.ink, 2.5) + t(Pp[0] + 84, Pp[1] - 22, 'θ = 70°', { size: 16, weight: 700 });
  b += t(350, 296, 'd = 0.25 m', { size: 17, weight: 700, anchor: 'middle' });
  b += t(foot[0] - 20, foot[1] + 26, 'perpendicular distance', { size: 15, weight: 700, fill: C.blue, anchor: 'end' }) + t(foot[0] - 20, foot[1] + 46, 'to the line of action = d sin θ', { size: 15, weight: 700, fill: C.blue, anchor: 'end' });
  b += t(600, 430, 'moment = F d sin θ', { size: 18, weight: 700 }) + t(600, 458, '= 60 × 0.25 × sin 70° = 14 N m', { size: 18, weight: 700 }) + t(600, 486, '(15 N m if the force were at 90°)', { size: 15, fill: C.muted });
  add('01-moment-force-at-angle',
    svg(900, 580, 'Moment of a force at an angle', b),
    'A spanner of length 0.25 m pivoted at one end. A 60 N force acts at its far end at 70 degrees to the spanner. A dashed line shows the perpendicular distance from the pivot to the force’s line of action, and the working gives a moment of 14 N m.',
    'A 60 N force at 70° to a 0.25 m spanner gives a moment of F d sin θ = 60 × 0.25 × sin 70° = 14 N m, less than the 15 N m at 90°.',
    '## The moment of a force');
}
