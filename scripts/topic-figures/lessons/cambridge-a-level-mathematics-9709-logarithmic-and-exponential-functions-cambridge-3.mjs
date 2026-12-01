// Figure for Cambridge A Level Mathematics 9709, 3.2 Logarithmic and exponential functions: y = e^x and y = ln x reflected in y = x.
import { svg, panel, t, C } from '../style.mjs';
import { dash, line, dot } from '../shapes.mjs';
import { W, frame, axesAt, curve, near } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-logarithmic-and-exponential-functions-cambridge-3';

function inverse() {
  const S = 62;
  const g = frame(60, 100 + 7 * S + 30, 7 * S, 7 * S, -3, 4, -3, 4); // equal scale, 7 x 7 units
  near(Math.exp(0), 1); near(Math.log(1), 0); near(Math.log(Math.exp(1.7)), 1.7);
  const o = [];
  o.push(axesAt(g, { xl: 'x', yl: 'y', xlOff: [0, 34] }));
  o.push(dash(g.X(-3), g.Y(-3), g.X(4), g.Y(4), C.muted, 2.5));
  o.push(curve(g, Math.exp, -3, 4, { stroke: C.blue, w: 5 }));
  o.push(curve(g, Math.log, 0.0498, 4, { stroke: C.rust, w: 5 }));
  o.push(dot(g.X(0), g.Y(1), C.mustard), dot(g.X(1), g.Y(0), C.mustard));
  o.push(t(g.X(0) - 14, g.Y(1) - 8, '(0, 1)', { size: 17, weight: 700, anchor: 'end' }));
  o.push(t(g.X(1) + 8, g.Y(0) + 28, '(1, 0)', { size: 17, weight: 700 }));
  o.push(t(g.X(-0.2), g.Y(3.5), 'y = eˣ', { size: 20, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(t(g.X(3.55), g.Y(1.8), 'y = ln x', { size: 20, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(g.X(3.95), g.Y(2.55), 'y = x', { size: 17, weight: 700, fill: C.muted, anchor: 'end' }));
  const px = 530;
  o.push(panel(px, 124, 340, 436));
  const L = (y, s, o2 = {}) => t(px + 20, y, s, { size: 17, ...o2 });
  o.push(L(160, 'y = eˣ', { weight: 700, fill: C.blue }));
  o.push(L(186, 'passes through (0, 1)'));
  o.push(L(210, 'asymptote y = 0 (the x-axis)'));
  o.push(L(234, 'domain: all real x;  range: y &gt; 0'));
  o.push(L(288, 'y = ln x', { weight: 700, fill: C.rust }));
  o.push(L(314, 'passes through (1, 0)'));
  o.push(L(338, 'asymptote x = 0 (the y-axis)'));
  o.push(L(362, 'domain: x &gt; 0;  range: all real y'));
  o.push(L(416, 'y = ln x is the reflection of', { weight: 700, fill: C.tealDark }));
  o.push(L(440, 'y = eˣ in the line y = x.', { weight: 700, fill: C.tealDark }));
  o.push(L(494, 'e^(ln x) = x for x &gt; 0', { size: 16 }));
  o.push(L(518, 'ln(eˣ) = x for every real x', { size: 16 }));
  return svg(W, 100 + 7 * S + 70, 'y = eˣ and y = ln x are inverse functions', o.join('\n'));
}

export const figures = [
  { name: '01-exp-and-ln-graphs', after: '## The laws and the two inverse facts', svg: inverse(),
    alt: 'Graphs of y equals e to the x and y equals ln x on equal axes, with the dashed line y equals x between them. The exponential passes through (0, 1) with asymptote y equals 0; the logarithm passes through (1, 0) with asymptote x equals 0. Each curve is the reflection of the other in y equals x.',
    caption: 'y = ln x is the reflection of y = eˣ in the line y = x.' },
];
