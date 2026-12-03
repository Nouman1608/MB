// Figure for Edexcel IAL Maths YMA01 M1, Kinematics in a straight line: the notes' velocity-time self-test graph.
import { C, W, fig, eq, t, arrow, line, dot, poly, halo, sup } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-m1-kinematics-straight-line';

function vt() {
  const v = (tt) => 12 - 2 * tt;
  eq(v(0), 12); eq(v(8), -4); eq(v(6), 0); eq((-4 - 12) / 8, -2);
  const above = 0.5 * 6 * 12, below = 0.5 * 2 * 4;
  eq(above, 36); eq(below, 4); eq(above - below, 32); eq(above + below, 40);
  const x0 = 130, y0 = 340, sx = 80, sy = 18;
  const X = (tt) => x0 + tt * sx, Y = (vv) => y0 - vv * sy;
  const o = [];
  o.push(poly([[X(0), Y(0)], [X(0), Y(12)], [X(6), Y(0)]], 'none', 0, C.tealLight));
  o.push(poly([[X(6), Y(0)], [X(8), Y(-4)], [X(8), Y(0)]], 'none', 0, C.cream));
  o.push(arrow(x0 - 20, y0, X(8) + 90, y0, { w: 3 }));
  o.push(arrow(x0, Y(-6.5), x0, Y(14), { w: 3 }));
  o.push(t(X(8) + 90, y0 - 12, 't', { size: 22, weight: 700, anchor: 'end' }));
  o.push(t(x0 + 16, Y(14) + 10, 'v', { size: 22, weight: 700 }));
  o.push(line(X(0), Y(12), X(8), Y(-4), C.rust, 5));
  o.push(dot(X(0), Y(12)), dot(X(6), Y(0)), dot(X(8), Y(-4)));
  o.push(t(X(0) + 16, Y(12) - 6, '(0, 12)', { size: 19, weight: 700 }));
  o.push(t(X(6) + 14, Y(0) - 14, '(6, 0)', { size: 19, weight: 700 }));
  o.push(t(X(8) + 18, Y(-4) + 6, '(8, −4)', { size: 19, weight: 700 }));
  o.push(t(X(1.3), Y(3.6), 'area ½ × 6 × 12 = 36', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(X(7.4), Y(-4) + 32, 'area ½ × 2 × 4 = 4', { size: 18, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(60, 500, 'Gradient: (−4 − 12) ÷ 8 = −2, so the acceleration is −2 m s' + sup('−2') + '. At rest at t = 6.', { size: 19 }));
  o.push(t(60, 534, 'Displacement: 36 − 4 = 32 m (area below the axis is subtracted).', { size: 19 }));
  o.push(t(60, 568, 'Distance travelled: 36 + 4 = 40 m (area below the axis is added).', { size: 19, weight: 700, fill: C.tealDark }));
  return fig(600, 'Velocity–time graph from (0, 12) to (8, −4)', o.join('\n'));
}

export const figures = [
  { name: '01-velocity-time-areas', after: '## The four kinds of graph', svg: vt(),
    alt: 'A velocity–time graph: a straight line from (0, 12) to (8, −4) crossing the time axis at t = 6. The area above the axis is a triangle of area 36; the area below is a triangle of area 4. Displacement is 32 m and distance travelled is 40 m.',
    caption: 'A velocity–time line from (0, 12) to (8, −4): the gradient gives the acceleration −2 m s⁻², the areas give displacement 32 m and distance 40 m.' },
];
