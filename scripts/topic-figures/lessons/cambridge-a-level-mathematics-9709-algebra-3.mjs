// Figure for Cambridge A Level Mathematics 9709, 3.1 Algebra: the modulus inequality |x - 4| < 3 (from the notes' self-test).
import { svg, panel, t, C } from '../style.mjs';
import { dash, line, dot } from '../shapes.mjs';
import { W, frame, axesAt, curve, poly, xtick, ytick, near } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-algebra-3';

function modulus() {
  const g = frame(120, 440, 640, 290, -0.5, 8.5, -0.5, 4.6);
  const V = (x) => Math.abs(x - 4);
  // exact intersections of y = |x - 4| with y = 3
  const lo = 4 - 3, hi = 4 + 3;
  near(V(lo), 3); near(V(hi), 3); near(V(4), 0);
  const o = [];
  o.push(poly([[g.X(lo), g.Y(3)], [g.X(4), g.Y(0)], [g.X(hi), g.Y(3)]], C.teal, 'none', 0, 0.7));
  o.push(axesAt(g, { xl: 'x', yl: 'y', xlOff: [0, 36] }));
  o.push(curve(g, V, -0.5, 8.5, { stroke: C.blue, w: 5 }));
  o.push(dash(g.X(0), g.Y(3), g.X(8.5), g.Y(3), C.rust, 3));
  o.push(dash(g.X(lo), g.Y(3), g.X(lo), g.Y(0), C.ink, 2));
  o.push(dash(g.X(hi), g.Y(3), g.X(hi), g.Y(0), C.ink, 2));
  o.push(dot(g.X(lo), g.Y(3), C.mustard), dot(g.X(hi), g.Y(3), C.mustard));
  o.push(xtick(g, 1, '1'), xtick(g, 4, '4'), xtick(g, 7, '7'));
  o.push(ytick(g, 3, '3', 0, { dx: -14 }));
  o.push(t(g.X(7.9), g.Y(4.0), 'y = |x − 4|', { size: 20, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(t(g.X(8.4), g.Y(3) - 12, 'y = 3', { size: 20, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(g.X(4), g.Y(1.2), 'V is below the line', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(g.X(4), g.Y(1.2) + 22, 'for 1 &lt; x &lt; 7', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(panel(60, 470, 780, 130));
  o.push(t(450, 508, 'Solve |x − 4| &lt; 3:  the distance from x to 4 is less than 3', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(450, 542, 'Rule: |x − a| &lt; b  ⇔  a − b &lt; x &lt; a + b.  Here a = 4 and b = 3, so 1 &lt; x &lt; 7.', { size: 18, anchor: 'middle' }));
  o.push(t(450, 574, '|x − a| is the distance from x to a, so |x − 4| &lt; 3 means x is within 3 of 4.', { size: 16, fill: C.muted, anchor: 'middle' }));
  return svg(W, 630, 'Solving a modulus inequality from a graph', o.join('\n'));
}

export const figures = [
  { name: '01-modulus-inequality-graph', after: '## Modulus inequalities with one ordinary side', svg: modulus(),
    alt: 'Graph of y equals the modulus of x minus 4, a V with its vertex at (4, 0), and the horizontal line y equals 3. They meet at x equals 1 and x equals 7. The part of the V below the line is shaded, showing that the modulus of x minus 4 is less than 3 when x is between 1 and 7.',
    caption: 'The V-shaped graph of |x − 4| lies below y = 3 for 1 < x < 7.' },
];
