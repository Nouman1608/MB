import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, ax, P, fcurve, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-equation-of-state');
export { slug, figures };
{
  let b = panel(30, 100, 270, 460) + panel(315, 100, 270, 460) + panel(600, 100, 270, 460);
  b += t(165, 136, 'p against V', { size: 18, weight: 700, anchor: 'middle' }) + t(450, 136, 'p against 1/V', { size: 18, weight: 700, anchor: 'middle' }) + t(735, 136, 'pV against T', { size: 18, weight: 700, anchor: 'middle' });
  // panel 1: two isotherms
  {
    const ox = 70, oy = 440, m = P(ox, oy, 138, 120);
    b += ax(ox, oy, 210, 260, 'V', 'p', { dy: 40 });
    b += fcurve((v) => 0.6 / v, 0.3, 1.35, m, C.blue, 4.5, 80, 2.1);
    b += fcurve((v) => 1.2 / v, 0.6, 1.35, m, C.rust, 4.5, 80, 2.1);
    b += rt(m(1.35, 0.44)[0] + 8, m(1.35, 0.44)[1] + 6, 'T_{1}', { size: 17, weight: 700, fill: C.blue });
    b += rt(m(1.35, 0.89)[0] + 8, m(1.35, 0.89)[1] + 6, 'T_{2}', { size: 17, weight: 700, fill: C.rust });
    b += t(165, 508, 'constant T: a curve', { size: 14.5, fill: C.muted, anchor: 'middle' }) + t(165, 528, 'higher T is further from the axes', { size: 14.5, fill: C.muted, anchor: 'middle' });
  }
  // panel 2: straight line
  {
    const ox = 355, oy = 440, m = P(ox, oy, 190, 190);
    b += ax(ox, oy, 210, 260, '1/V', 'p', { dy: 40 });
    b += poly([m(0, 0), m(1, 1)], C.blue, 4.5);
    b += rt(m(0.4, 0.28)[0], m(0.4, 0.28)[1], 'gradient = nRT', { size: 17, weight: 700, fill: C.blue, anchor: 'start' });
    b += t(450, 508, 'constant T: straight line', { size: 14.5, fill: C.muted, anchor: 'middle' }) + t(450, 528, 'through the origin', { size: 14.5, fill: C.muted, anchor: 'middle' });
  }
  // panel 3: pV against T
  {
    const ox = 640, oy = 440, m = P(ox, oy, 190, 190);
    b += ax(ox, oy, 210, 260, 'T / K', 'pV', { dy: 40 });
    b += poly([m(0, 0), m(1, 1)], C.rust, 4.5);
    b += rt(m(0.4, 0.28)[0], m(0.4, 0.28)[1], 'gradient = nR', { size: 17, weight: 700, fill: C.rust, anchor: 'start' });
    b += t(735, 508, 'fixed amount of gas: straight', { size: 14.5, fill: C.muted, anchor: 'middle' }) + t(735, 528, 'line through the origin', { size: 14.5, fill: C.muted, anchor: 'middle' });
  }
  add('01-equation-of-state-graphs',
    svg(900, 600, 'Equation of state graphs', b),
    'Three graphs for a fixed amount of ideal gas. Left: p against V at constant temperature, two curves, with the higher temperature T2 further from the axes than T1. Middle: p against 1 over V at constant temperature, a straight line through the origin with gradient nRT. Right: pV against T in kelvin, a straight line through the origin with gradient nR.',
    'For an ideal gas, p against V at constant T is a curve (further out for higher T), p against 1/V is a straight line with gradient nRT, and pV against T is a straight line through the origin with gradient nR.',
    '## Reading equation-of-state graphs');
}
