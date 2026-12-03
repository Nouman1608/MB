// Figure for Cambridge A Level Mathematics 9709, 3.4 Differentiation: parametric tangent (x = 2t^2, y = 4t at t = 1), from the notes.
import { svg, panel, t, C } from '../style.mjs';
import { dash, line, dot } from '../shapes.mjs';
import { W, frame, axesAt, f1, xtick, ytick, near } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-differentiation-3';

function tangent() {
  const g = frame(60, 610, 400, 480, -1, 9, -4, 8); // 40 px per unit on both axes
  const X = (t) => 2 * t * t, Y = (t) => 4 * t;
  // gradient from the parametric formula, and a check against the curve y^2 = 8x
  near(4 / (4 * 1), 1);
  near(X(1), 2); near(Y(1), 4);
  for (let tt = -1; tt <= 2; tt += 0.25) near(Y(tt) ** 2, 8 * X(tt), 1e-9);
  // the line y = x + 2 touches y^2 = 8x: (x + 2)^2 = 8x has the double root x = 2
  near((2 + 2) ** 2, 8 * 2);
  const pts = []; for (let i = 0; i <= 200; i++) { const tt = -1 + (3 * i) / 200; pts.push(`${f1(g.X(X(tt)))},${f1(g.Y(Y(tt)))}`); }
  const o = [];
  o.push(axesAt(g, { xl: 'x', yl: 'y', xlOff: [0, 34] }));
  o.push(`<path d="M${pts.join(' L')}" fill="none" stroke="${C.blue}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`);
  o.push(line(g.X(-1), g.Y(1), g.X(6), g.Y(8), C.rust, 4));
  o.push(dash(g.X(2), g.Y(4), g.X(2), g.Y(0), C.ink, 2), dash(g.X(2), g.Y(4), g.X(0), g.Y(4), C.ink, 2));
  o.push(xtick(g, 2, '2'), ytick(g, 4, '4'));
  o.push(dot(g.X(2), g.Y(4), C.mustard, 10));
  o.push(t(g.X(2) + 16, g.Y(4) + 34, '(2, 4), t = 1', { size: 18, weight: 700 }));
  o.push(t(g.X(0.35), g.Y(6.6), 'tangent', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(g.X(0.35), g.Y(6.6) + 22, 'y = x + 2', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(g.X(8.9), g.Y(4.2), 'x = 2t², y = 4t', { size: 18, weight: 700, fill: C.blue, anchor: 'end' }));
  const px = 500;
  o.push(panel(px, 140, 370, 330));
  const L = (y, s, o2 = {}) => t(px + 22, y, s, { size: 18, ...o2 });
  o.push(L(178, 'x = 2t², y = 4t at t = 1', { weight: 700 }));
  o.push(L(222, 'dy/dx = (dy/dt) ÷ (dx/dt)', { fill: C.tealDark, weight: 700 }));
  o.push(L(252, '= 4 ÷ (4t) = 1/t = 1'));
  o.push(L(298, 'Point on the curve: (2, 4)', { weight: 700 }));
  o.push(L(344, 'Tangent: gradient 1 through (2, 4)', { fill: C.rust, weight: 700 }));
  o.push(L(374, 'y − 4 = 1 × (x − 2)', { fill: C.rust }));
  o.push(L(404, 'y = x + 2', { fill: C.rust, weight: 700 }));
  o.push(L(448, 'Horizontal tangent: dy/dt = 0.', { size: 16, fill: C.muted }));
  return svg(W, 660, 'Tangent to a parametric curve', o.join('\n'));
}

export const figures = [
  { name: '01-parametric-tangent', after: '## Parametric differentiation', svg: tangent(),
    alt: 'Graph of the parametric curve x equals 2t squared, y equals 4t, a parabola opening to the right. At t equals 1 the point is (2, 4) and the gradient dy/dx equals 4 over 4t, which is 1. The tangent line y equals x plus 2 touches the curve at that point.',
    caption: 'For x = 2t², y = 4t, dy/dx = 1/t, so at t = 1 the tangent at (2, 4) is y = x + 2.' },
];
