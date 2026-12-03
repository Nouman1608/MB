// Figure for Cambridge A Level Mathematics 9709, 3.8 Differential equations: dx/dt = k/x^2 with two conditions (from the notes).
import { svg, panel, t, C } from '../style.mjs';
import { dash, dot } from '../shapes.mjs';
import { W, frame, axesAt, curve, xtick, ytick, near } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-differential-equations';

function twoConditions() {
  // x^3/3 = kt + c ; t = 0, x = 1 -> c = 1/3 ; t = 7, x = 2 -> 8/3 = 7k + 1/3 -> k = 1/3 ; x^3 = t + 1
  const c = 1 / 3, k = (8 / 3 - c) / 7;
  near(k, 1 / 3);
  const x = (tt) => Math.cbrt(3 * (k * tt + c));
  near(x(0), 1); near(x(7), 2); near(x(0) ** 3, 0 + 1); near(x(7) ** 3, 7 + 1);
  const g = frame(90, 500, 400, 330, 0, 9, 0, 2.5);
  const o = [];
  o.push(axesAt(g, { xl: 't', yl: 'x', xlOff: [0, 36] }));
  o.push(curve(g, x, 0, 9, { stroke: C.blue, w: 5 }));
  o.push(dash(g.X(7), g.Y(2), g.X(7), g.Y(0), C.ink, 2), dash(g.X(7), g.Y(2), g.X(0), g.Y(2), C.ink, 2));
  o.push(xtick(g, 7, '7'), ytick(g, 1, '1'), ytick(g, 2, '2'));
  o.push(dot(g.X(0), g.Y(1), C.mustard), dot(g.X(7), g.Y(2), C.mustard));
  o.push(t(g.X(0) + 16, g.Y(1) + 30, 'x = 1 at t = 0', { size: 16, weight: 700 }));
  o.push(t(g.X(7) - 14, g.Y(2) - 16, 'x = 2 at t = 7', { size: 16, weight: 700, anchor: 'end' }));
  o.push(t(g.X(9) - 4, g.Y(2.42), 'x = ∛(t + 1)', { size: 19, weight: 700, fill: C.blue, anchor: 'end' }));
  const px = 530;
  o.push(panel(px, 130, 340, 400));
  const L = (y, s, o2 = {}) => t(px + 20, y, s, { size: 17, ...o2 });
  o.push(L(166, 'dx/dt = k/x²', { weight: 700 }));
  o.push(L(190, 'x = 1 at t = 0; x = 2 at t = 7', { fill: C.muted, size: 15 }));
  o.push(L(232, 'Separate and integrate:', { fill: C.tealDark, weight: 700 }));
  o.push(L(258, '∫ x² dx = ∫ k dt'));
  o.push(L(284, 'x³/3 = kt + c'));
  o.push(L(326, 'First condition fixes c:', { fill: C.rust, weight: 700 }));
  o.push(L(352, 't = 0, x = 1: c = 1/3'));
  o.push(L(394, 'Second condition fixes k:', { fill: C.rust, weight: 700 }));
  o.push(L(420, 't = 7, x = 2: 8/3 = 7k + 1/3'));
  o.push(L(446, 'so k = 1/3'));
  o.push(L(490, 'x³ = t + 1,  x = ∛(t + 1)', { weight: 700, fill: C.blue }));
  return svg(W, 570, 'A separable equation with two conditions', o.join('\n'));
}

export const figures = [
  { name: '01-two-conditions', after: '## Separating the variables', svg: twoConditions(),
    alt: 'Graph of x equals the cube root of t plus 1, rising from (0, 1) to (7, 2). Beside it, working for dx/dt equals k over x squared: separating gives x cubed over 3 equals kt plus c; the first condition gives c equal to one third, the second gives k equal to one third, so x cubed equals t plus 1.',
    caption: 'The first condition fixes c and the second fixes k, giving x = ∛(t + 1).' },
];
