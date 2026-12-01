// Figure for Cambridge A Level Mathematics 9709, 4.2 Kinematics: what a velocity-time graph shows (the notes' "Graphs" section).
// The graph is a generic sketch with no scale: a straight rise, a flat section, then a fall through zero to negative velocity.
import { svg, panel, t, C } from '../style.mjs';
import { dash, line, rect } from '../shapes.mjs';
import { W, frame, poly, near } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-kinematics-of-motion-in-a-straight-line-cambridge';

function vt() {
  const pts = [[0, 0], [2, 4], [5, 4], [7, 0], [9, -3]];
  near(pts[3][1], 0);                                  // the graph crosses the t-axis at t = 7
  const g = frame(110, 400, 650, 300, 0, 10, -4.5, 5.5);
  const o = [];
  const X = g.X, Y = g.Y;
  o.push(poly([[X(0), Y(0)], [X(2), Y(4)], [X(5), Y(4)], [X(7), Y(0)]], C.teal, 'none', 0, 0.8));
  o.push(poly([[X(7), Y(0)], [X(9), Y(-3)], [X(9), Y(0)]], C.rust, 'none', 0, 0.45));
  o.push(`<line x1="${X(0)}" y1="${Y(0)}" x2="${X(10)}" y2="${Y(0)}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<line x1="${X(0)}" y1="${Y(-4.5)}" x2="${X(0)}" y2="${Y(5.5)}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(t(X(10), Y(0) + 34, 't', { size: 19, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 12, Y(5.5) + 8, 'v', { size: 19, weight: 700 }));
  o.push(`<polyline points="${pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="none" stroke="${C.blue}" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"/>`);
  // gradient triangle on the first segment
  o.push(dash(X(0.6), Y(1.2), X(1.4), Y(1.2), C.ink, 2.5), dash(X(1.4), Y(1.2), X(1.4), Y(2.8), C.ink, 2.5));
  o.push(t(X(1.55), Y(1.45), 'gradient', { size: 15, weight: 700 }));
  o.push(t(X(1.55), Y(1.45) + 22, '= acceleration', { size: 15, weight: 700 }));
  o.push(t(X(3.5), Y(4) - 14, 'horizontal: constant velocity', { size: 16, weight: 700, fill: C.blue, anchor: 'middle' }));
  o.push(t(X(4.2), Y(2.55), 'area above the t-axis', { size: 15, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(X(4.2), Y(2.55) + 22, '= positive displacement', { size: 15, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(X(7.5), Y(-1.9), 'area below the axis:', { size: 15, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(X(7.5), Y(-1.9) + 20, 'negative displacement,', { size: 15, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(X(7.5), Y(-1.9) + 40, 'but positive distance', { size: 15, weight: 700, fill: C.rust, anchor: 'end' }));
  // table
  const ty = 468, rh = 40;
  o.push(rect(60, ty, 780, rh, C.tealLight, C.panelEdge, 2, 8));
  o.push(t(80, ty + 27, 'Graph', { size: 17, weight: 700 }), t(260, ty + 27, 'Gradient', { size: 17, weight: 700 }), t(520, ty + 27, 'Area', { size: 17, weight: 700 }));
  [['s–t graph', 'velocity', '—'], ['v–t graph', 'acceleration', 'displacement']].forEach(([a, b, c], i) => {
    const y = ty + rh * (i + 1);
    o.push(rect(60, y, 780, rh, '#ffffff', C.panelEdge, 2, 0));
    o.push(t(80, y + 27, a, { size: 17, weight: 700 }), t(260, y + 27, b, { size: 17 }), t(520, y + 27, c, { size: 17 }));
  });
  o.push(t(450, ty + rh * 3 + 28, 'Horizontal s–t line: at rest.  A curved s–t graph: the velocity is changing.', { size: 16, anchor: 'middle', fill: C.tealDark, weight: 700 }));
  return svg(W, ty + rh * 3 + 56, 'What a velocity–time graph shows', o.join('\n'));
}

export const figures = [
  { name: '01-velocity-time-graph', after: '## Graphs', svg: vt(),
    alt: 'A velocity-time graph sketch with no scale: velocity rises in a straight line, stays constant along a horizontal section, then falls through zero to negative values. The gradient is acceleration, the area above the time axis is positive displacement, and the area below it is negative displacement but positive distance. A table gives the gradient of an s-t graph as velocity and of a v-t graph as acceleration, with the v-t area as displacement.',
    caption: 'On a v–t graph the gradient is acceleration and the area is displacement; area below the axis is negative displacement.' },
];
