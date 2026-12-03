import { C, svg, panel, t, line, dash, poly, rect, box, baseAxes, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-rotational-dynamics');
export { slug, figures };

// 01 omega-t and theta-t graphs for uniform angular acceleration
{
  let s = panel(30, 110, 410, 390) + panel(460, 110, 410, 390);
  {
    const ox = 100, oy = 440, tx = 280, w1 = 70, w2 = 190;
    s += t(235, 145, 'ω against t', { size: 20, weight: 700, anchor: 'middle' });
    s += baseAxes(ox, oy, 320, 270, 't', 'ω');
    s += poly([[ox, oy], [ox, oy - w1], [ox + tx, oy - w2], [ox + tx, oy]], C.tealDark, 0.1, C.tealLight);
    s += line(ox, oy - w1, ox + tx, oy - w2, C.rust, 5);
    s += dash(ox + tx, oy, ox + tx, oy - w2, C.muted, 2) + dash(ox, oy - w2, ox + tx, oy - w2, C.muted, 2);
    s += t(ox - 8, oy - w1 + 6, 'ω₁', { size: 17, weight: 700, anchor: 'end' }) + t(ox - 8, oy - w2 + 6, 'ω₂', { size: 17, weight: 700, anchor: 'end' });
    s += t(ox + tx, oy + 28, 't', { size: 17, weight: 700, anchor: 'middle' });
    s += t(ox + 128, oy - 40, 'area = θ', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' });
    s += t(ox + 90, oy - 165, 'gradient = α', { size: 18, weight: 700, fill: C.rust, anchor: 'middle' });
  }
  {
    const ox = 540, oy = 440, tx = 280, w1 = 0.35, a = 0.0012; // theta = w1*t + 0.5*a*t^2 (px units)
    s += t(665, 145, 'θ against t', { size: 20, weight: 700, anchor: 'middle' });
    s += baseAxes(ox, oy, 320, 270, 't', 'θ');
    const f = (x) => 0.1 * x + 0.5 * 0.004 * x * x;
    const pts = [];
    for (let x = 0; x <= tx; x += 5) pts.push([ox + x, oy - f(x)]);
    s += poly(pts, C.rust, 5);
    const x0 = 170, sl = 0.1 + 0.004 * x0;
    s += line(ox + x0 - 70, oy - f(x0) + sl * 70, ox + x0 + 70, oy - f(x0) - sl * 70, C.tealDark, 3);
    s += t(ox + x0 + 28, oy - f(x0) + 52, 'gradient = ω', { size: 18, weight: 700, fill: C.tealDark });
  }
  s += box(30, 515, 840, 80, ['Uniform α: the ω–t line is straight. A curved ω–t line means α changes: draw a tangent.', 'θ–t gradient = ω.'], { size: 17, weight: 600, lh: 28 });
  add('01-rotation-graphs',
    svg(900, 620, 'Rotational motion graphs', s),
    'Left: graph of angular velocity ω against time t for uniform angular acceleration, a straight line from ω₁ to ω₂. Its gradient is the angular acceleration α and the area beneath it is the angular displacement θ. Right: graph of angular displacement θ against time; a curve whose gradient at any point, found from a tangent, is the angular velocity ω.',
    'On an ω–t graph the gradient is α and the area is θ; on a θ–t graph the gradient is ω.',
    '## 3.11.1.3 Rotational motion and graphs');
}
