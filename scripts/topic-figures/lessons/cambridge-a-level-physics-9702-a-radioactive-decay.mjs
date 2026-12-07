import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, ax, P, fcurve } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-radioactive-decay');
export { slug, figures };
{
  let b = panel(30, 100, 440, 470) + panel(490, 100, 380, 470);
  b += t(250, 138, 'Exponential decay', { size: 19, weight: 700, anchor: 'middle' });
  const ox = 100, oy = 450, sx = 78, sy = 250, m = P(ox, oy, sx, sy);
  b += ax(ox, oy, 340, 290, 'time t', 'x', { dy: 50 });
  b += fcurve((n) => Math.pow(0.5, n), 0, 4.2, m, C.rust, 4.5, 120);
  for (const [n, lab, xl] of [[0, 'x_{0}', ''], [1, 'x_{0}/2', 't½'], [2, 'x_{0}/4', '2t½'], [3, 'x_{0}/8', '3t½']]) {
    const [x, y] = m(n, Math.pow(0.5, n));
    b += dot(x, y, C.mustard, 8);
    if (n > 0) b += dash(x, oy, x, y, C.muted, 2) + dash(ox, y, x, y, C.muted, 2) + rt(x, oy + 26, xl.replace('t½', 't_{½}'), { size: 15, weight: 700, anchor: 'middle' });
    b += rt(ox - 10, y + 6, lab, { size: 15, weight: 700, anchor: 'end' });
  }
  b += t(250, 548, 'halves in each equal step of one half-life', { size: 15, fill: C.muted, anchor: 'middle' });
  // log graph
  b += t(680, 138, 'Logarithmic graph', { size: 19, weight: 700, anchor: 'middle' });
  const qx = 540, qy = 450, mm = P(qx, qy, 250, 240);
  b += ax(qx, qy, 300, 290, 'time t', 'ln x', { dy: 50 });
  b += poly([mm(0, 1), mm(1, 0.1)], C.blue, 4.5);
  b += dot(...mm(0, 1), C.mustard, 8);
  b += rt(qx + 14, mm(0, 1)[1] - 14, 'intercept ln x_{0}', { size: 16, weight: 700, anchor: 'start' });
  b += rt(mm(0.45, 0.65)[0] + 16, mm(0.45, 0.65)[1] - 6, 'gradient = –λ', { size: 17, weight: 700, fill: C.blue, anchor: 'start' });
  b += rt(680, 548, 'straight line: ln x = ln x_{0} – λt', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-decay-curve-and-log-graph',
    svg(900, 600, 'Radioactive decay graphs', b),
    'Left: an exponential decay curve of x against time falling from x0 to x0 over 2 after one half-life, x0 over 4 after two half-lives and x0 over 8 after three, with dashed guide lines. Right: a straight line graph of the natural logarithm of x against time with intercept ln x0 and gradient minus lambda.',
    'The count or activity halves in every half-life, giving a decay curve that approaches zero; a graph of ln x against t is a straight line with gradient –λ and intercept ln x₀.',
    '### Sketching the curve');
}
