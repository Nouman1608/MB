// Figure for Cambridge A Level Mathematics 9709, 3.6 Numerical solution of equations:
// roots of x^3 - 5x + 1 = 0 found as intersections of y = x^3 and y = 5x - 1 (the notes' example).
import { svg, panel, t, C } from '../style.mjs';
import { dash, dot } from '../shapes.mjs';
import { W, frame, axesAt, curve, area, bisect, near, xtick } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-numerical-solution-of-equations-cambridge-3';

function roots() {
  const f = (x) => x ** 3 - 5 * x + 1;
  const r = [bisect(f, -3, -2), bisect(f, 0, 1), bisect(f, 2, 3)];
  // f has exactly three sign changes on [-3, 3]: three intersections
  let changes = 0; for (let x = -3; x < 3; x += 0.001) if ((f(x) < 0) !== (f(x + 0.001) < 0)) changes++;
  near(changes, 3);
  // the iteration x(n+1) = (x(n)^3 + 1)/5 from 2 heads to about 0.2016 (the notes' claim)
  let x = 2; for (let i = 0; i < 60; i++) x = (x ** 3 + 1) / 5;
  near(Number(x.toFixed(4)), 0.2016); near(r[1], x, 1e-9);
  near(r[2] > 2 && r[2] < 3 ? 1 : 0, 1);
  const g = frame(100, 560, 700, 440, -3, 3, -28, 28);
  const o = [];
  o.push(area(g, () => 28, () => -28, 2, 3, C.tealLight, { opacity: 0.9 }));
  o.push(axesAt(g, { xl: 'x', yl: 'y', xlOff: [0, 36] }));
  o.push(curve(g, (v) => v ** 3, -3, 3, { stroke: C.blue, w: 5 }));
  o.push(curve(g, (v) => 5 * v - 1, -3, 3, { stroke: C.rust, w: 5 }));
  r.forEach((x0) => o.push(dot(g.X(x0), g.Y(5 * x0 - 1), C.mustard, 9)));
  o.push(xtick(g, 2, '2', 0, { dy: -12 }));
  o.push(t(g.X(2.5), g.Y(-21), 'a root between', { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(g.X(2.5), g.Y(-21) + 20, '2 and 3', { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(g.X(0.2016) + 20, g.Y(0) + 40, '≈ 0.2016', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(g.X(-1.8), g.Y(-22), 'y = x³', { size: 20, weight: 700, fill: C.blue }));
  o.push(t(g.X(0.9), g.Y(11), 'y = 5x − 1', { size: 20, weight: 700, fill: C.rust }));
  o.push(panel(60, 600, 780, 150));
  o.push(t(450, 636, 'x³ − 5x + 1 = 0  is the same as  x³ = 5x − 1', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(450, 668, 'The graphs of y = x³ and y = 5x − 1 meet three times, so there are three roots.', { size: 17, anchor: 'middle' }));
  o.push(t(450, 698, 'Starting at 2, xₙ₊₁ = (xₙ³ + 1)/5 heads to about 0.2016, not to the root between 2 and 3.', { size: 17, anchor: 'middle', fill: C.rust, weight: 700 }));
  o.push(t(450, 728, 'Say so in words and use a different rearrangement.', { size: 16, anchor: 'middle', fill: C.muted }));
  return svg(W, 780, 'Counting roots from two graphs', o.join('\n'));
}

export const figures = [
  { name: '01-count-roots-two-graphs', after: '## Locating a root', svg: roots(),
    alt: 'Graphs of y equals x cubed and y equals 5x minus 1 meeting at three points, so x cubed minus 5x plus 1 equals 0 has three roots. A shaded band marks the root between 2 and 3, and another root is marked near 0.2016. The iteration x n plus 1 equals x n cubed plus 1 over 5 starting at 2 heads to about 0.2016, a different root.',
    caption: 'Sketching y = x³ and y = 5x − 1 shows three roots; the iteration (xₙ³ + 1)/5 from 2 reaches a different root, about 0.2016.' },
];
