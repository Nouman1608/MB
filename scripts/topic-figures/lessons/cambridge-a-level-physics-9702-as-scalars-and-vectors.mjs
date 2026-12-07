import { C, svg, panel, t, rt, ray, dash, line, make, circ, poly } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-scalars-and-vectors');
export { slug, figures };
{
  let b = panel(30, 100, 840, 440);
  b += t(450, 138, 'Adding two forces with 120° between them', { size: 19, weight: 700, anchor: 'middle' });
  const s = 20, O = [330, 450], A = [O[0] + 7 * s, O[1]], Bv = [O[0] - 4.5 * s, O[1] - 9 * Math.sin(2 * Math.PI / 3) * s], S = [A[0] + (Bv[0] - O[0]), Bv[1]];
  b += dash(A[0], A[1], S[0], S[1], C.muted, 2.5) + dash(Bv[0], Bv[1], S[0], S[1], C.muted, 2.5);
  b += ray(O[0], O[1], A[0], A[1], C.blue, 5) + ray(O[0], O[1], Bv[0], Bv[1], C.tealDark, 5) + ray(O[0], O[1], S[0], S[1], C.rust, 6);
  b += t((O[0] + A[0]) / 2, O[1] + 30, '7.0 N', { size: 18, weight: 700, anchor: 'middle', fill: C.blue });
  b += t(Bv[0] - 14, (O[1] + Bv[1]) / 2, '9.0 N', { size: 18, weight: 700, anchor: 'end', fill: C.tealDark });
  b += t(S[0] + 16, S[1] + 12, 'R = 8.2 N', { size: 18, weight: 700, fill: C.rust });
  const arc = []; for (let a = 0; a <= 120; a += 6) arc.push([O[0] + 38 * Math.cos(a * Math.PI / 180), O[1] - 38 * Math.sin(a * Math.PI / 180)]);
  b += poly(arc, C.ink, 2.5) + t(O[0] - 14, O[1] + 30, '120°', { size: 16, weight: 700, anchor: 'end' });
  b += t(560, 250, 'R² = 7.0² + 9.0² + 2(7.0)(9.0) cos 120°', { size: 17, weight: 700 }) + t(560, 280, '= 67', { size: 17, weight: 700 }) + t(560, 310, 'R = 8.2 N', { size: 17, weight: 700 });
  b += t(560, 350, 'R is smaller than the 9.0 N force alone', { size: 15, fill: C.muted });
  add('01-two-forces-120-degrees',
    svg(900, 560, 'Two forces at 120 degrees', b),
    'Two force vectors of 7.0 N and 9.0 N drawn from the same point with 120 degrees between them, completed into a parallelogram by dashed lines. The diagonal from the common point is the resultant, 8.2 N.',
    'The resultant of 7.0 N and 9.0 N with 120° between them is found with the cosine rule: R² = 49 + 81 + 2(7.0)(9.0) cos 120° = 67, so R = 8.2 N.',
    '## Adding vectors');
}
