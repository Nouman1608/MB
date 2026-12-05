// Cambridge IGCSE Mathematics 0580 symmetry: the notes' table of quadrilaterals (rectangle, rhombus, parallelogram, isosceles trapezium).
import { C, S, fig, t, poly, dash, ck, near, dist } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'igcse-mathematics-0580-symmetry';
export const needles = ['Rhombus', 'Parallelogram', 'Isosceles trapezium'];
const shapes = [
  { name: 'Rectangle', cx: 110, pts: [[-70, -45], [70, -45], [70, 45], [-70, 45]], lines: [[[-70, 0], [70, 0]], [[0, -45], [0, 45]]], L: 2, R: 2 },
  { name: 'Rhombus', cx: 330, pts: [[0, -62], [58, 0], [0, 62], [-58, 0]], lines: [[[0, -62], [0, 62]], [[-58, 0], [58, 0]]], L: 2, R: 2 },
  { name: 'Parallelogram', cx: 555, pts: [[-40, -45], [80, -45], [40, 45], [-80, 45]], lines: [], L: 0, R: 2 },
  { name: 'Isosceles trapezium', cx: 780, pts: [[-35, -45], [35, -45], [65, 45], [-65, 45]], lines: [[[0, -45], [0, 45]]], L: 1, R: 1 },
];
const sd = (p) => p.map((a, i) => dist(a, p[(i + 1) % p.length]));
const rs = sd(shapes[1].pts); rs.forEach((v) => near(v, rs[0], 1e-6));
const rc = sd(shapes[0].pts); ck(rc[0], rc[2]); ck(rc[1], rc[3]);
const pg = shapes[2].pts; ck(pg[1][0] - pg[0][0], pg[2][0] - pg[3][0]); ck(dist(pg[0], pg[3]), dist(pg[1], pg[2]));
const tz = shapes[3].pts; ck(dist(tz[1], tz[2]), dist(tz[0], tz[3]));
const o = [];
const cy = 215;
for (const s of shapes) {
  o.push(poly(s.pts.map(([x, y]) => [s.cx + x, cy + y]), C.cream, C.olive, 4));
  for (const [a, b] of s.lines) o.push(dash(s.cx + a[0], cy + a[1] * 1, s.cx + b[0], cy + b[1], C.rust, 3));
  o.push(t(s.cx, 340, s.name, { size: 17, weight: 700, anchor: 'middle', fill: C.ink }));
  o.push(t(s.cx, 372, `Lines of symmetry: ${s.L}`, { size: 16, anchor: 'middle', fill: C.rust }));
  o.push(t(s.cx, 400, `Rotational order: ${s.R}`, { size: 16, anchor: 'middle', fill: C.tealDark }));
}
o.push(t(450, 450, 'A parallelogram has order 2 but no lines of symmetry.', { size: 18, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-quadrilateral-symmetry', '## Symmetry of triangles and quadrilaterals',
  S(480, 'Symmetry of four quadrilaterals', o.join('\n')),
  'Four shapes. A rectangle has 2 lines of symmetry and rotational order 2. A rhombus has 2 lines of symmetry along its diagonals and order 2. A parallelogram has no lines of symmetry and order 2. An isosceles trapezium has 1 line of symmetry and order 1.',
  'Rectangle 2 lines, order 2; rhombus 2 lines (its diagonals), order 2; parallelogram 0 lines, order 2; isosceles trapezium 1 line, order 1.')];
