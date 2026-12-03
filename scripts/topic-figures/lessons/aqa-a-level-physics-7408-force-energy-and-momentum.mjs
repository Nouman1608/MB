import { C, svg, panel, t, line, dash, poly, box, baseAxes, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-force-energy-and-momentum');
export { slug, figures };

// 01 v-t and s-t graphs
{
  let s = panel(30, 110, 410, 390) + panel(460, 110, 410, 390);
  {
    const ox = 100, oy = 440, tx = 280, u = 70, v = 190;
    s += t(235, 145, 'v against t', { size: 20, weight: 700, anchor: 'middle' });
    s += baseAxes(ox, oy, 320, 270, 't', 'v');
    s += poly([[ox, oy], [ox, oy - u], [ox + tx, oy - v], [ox + tx, oy]], C.tealDark, 0.1, C.tealLight);
    s += line(ox, oy - u, ox + tx, oy - v, C.rust, 5);
    s += dash(ox + tx, oy, ox + tx, oy - v, C.muted, 2) + dash(ox, oy - v, ox + tx, oy - v, C.muted, 2);
    s += t(ox - 8, oy - u + 6, 'u', { size: 17, weight: 700, anchor: 'end' }) + t(ox - 8, oy - v + 6, 'v', { size: 17, weight: 700, anchor: 'end' });
    s += t(ox + 128, oy - 40, 'area = displacement', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' });
    s += t(ox + 18, oy - 168, 'gradient =', { size: 17, weight: 700, fill: C.rust }) + t(ox + 18, oy - 148, 'acceleration', { size: 17, weight: 700, fill: C.rust });
  }
  {
    const ox = 540, oy = 440, tx = 280;
    s += t(665, 145, 's against t', { size: 20, weight: 700, anchor: 'middle' });
    s += baseAxes(ox, oy, 320, 270, 't', 's');
    const f = (x) => 0.1 * x + 0.5 * 0.004 * x * x;
    const pts = [];
    for (let x = 0; x <= tx; x += 5) pts.push([ox + x, oy - f(x)]);
    s += poly(pts, C.rust, 5);
    const x0 = 170, sl = 0.1 + 0.004 * x0;
    s += line(ox + x0 - 70, oy - f(x0) + sl * 70, ox + x0 + 70, oy - f(x0) - sl * 70, C.tealDark, 3);
    s += t(ox + 20, 250, 'tangent gradient', { size: 17, weight: 700, fill: C.tealDark }) + t(ox + 20, 272, '= velocity', { size: 17, weight: 700, fill: C.tealDark });
  }
  s += box(30, 515, 840, 80, ['On a v–t graph the gradient is acceleration and the area is displacement.', 'Instantaneous velocity is the gradient of the tangent to the s–t curve.'], { size: 17, weight: 600, lh: 28 });
  add('01-motion-graphs',
    svg(900, 620, 'Motion graphs', s),
    'Left: velocity against time for uniform acceleration, a straight line from u to v. Its gradient is the acceleration and the area beneath it is the displacement. Right: displacement against time, a curve whose tangent at any time has a gradient equal to the instantaneous velocity.',
    'On a v–t graph the gradient is acceleration and the area is displacement; on an s–t graph the tangent gradient is the instantaneous velocity.',
    '## Motion along a straight line');
}
