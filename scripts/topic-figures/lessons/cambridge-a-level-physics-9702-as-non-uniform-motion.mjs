import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, ax, P, fcurve } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-non-uniform-motion');
export { slug, figures };
{
  let b = panel(30, 100, 840, 440);
  const m = P(140, 470, 1, 1);
  b += `<defs><marker id="ah" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${C.ink}"/></marker></defs>`;
  b += ax(140, 470, 680, 340, 'time t', 'velocity v', { dy: 62 });
  b += dash(140, 190, 800, 190, C.muted, 2.5);
  b += t(800, 178, 'terminal velocity: drag = weight, a = 0', { size: 16, weight: 700, anchor: 'end' });
  b += fcurve((x) => 280 * (1 - Math.exp(-x / 150)), 0, 640, m, C.rust, 5, 120);
  b += line(140, 470, 244, 275, C.blue, 4);
  b += t(150, 222, 'free fall, no drag:', { size: 16, weight: 700, fill: C.blue }) + t(150, 244, 'straight, gradient g', { size: 16, weight: 700, fill: C.blue });
  b += t(560, 285, 'with air resistance:', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }) + t(560, 307, 'gradient decreases to zero', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' });
  add('01-falling-velocity-time-graph',
    svg(900, 580, 'Velocity-time graph with air resistance', b),
    'Velocity against time. A straight line of gradient g rises steeply for free fall with no drag. A curve starts with the same gradient, then flattens and approaches a horizontal dashed line labelled terminal velocity.',
    'With air resistance the gradient starts at g and decreases to zero as drag rises to equal the weight, giving a constant terminal velocity; with no drag the graph would be a straight line of gradient g.',
    '### The velocity-time graph');
}
