import { C, svg, panel, t, line, dash, dot, circ, poly, ray, baseAxes, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-wind-energy');
export { slug, figures };

{
  let b = panel(30, 100, 400, 480) + panel(470, 100, 400, 480);
  // rotor
  const cx = 250, cy = 310, r = 100;
  b += t(230, 140, 'Swept circle', { size: 19, weight: 700, anchor: 'middle' });
  b += circ(cx, cy, r, C.tealLight, C.tealDark, 3);
  b += line(cx, cy, cx + r, cy, C.rust, 4.5) + dot(cx, cy, C.ink, 6);
  b += t(cx + r / 2, cy - 12, 'r', { size: 22, weight: 700, anchor: 'middle', fill: C.rust });
  for (const dy of [-60, 0, 60]) b += ray(50, cy + dy + (dy === 0 ? 0 : 0), 120, cy + dy, C.ink, 3);
  b += t(50, cy - 80, 'wind speed v', { size: 17, weight: 700 });
  b += rt(230, 450, 'swept area = πr^{2}', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += t(230, 484, 'r is the blade length, not the diameter.', { size: 16, fill: C.muted, anchor: 'middle' });
  b += rt(230, 530, 'P = ½πr^{2}ρv^{3}', { size: 22, weight: 700, anchor: 'middle' });
  // graph
  const ox = 540, oy = 480, sx = 130, sy = 33;
  b += t(670, 140, 'Wind speed and maximum power', { size: 19, weight: 700, anchor: 'middle' });
  b += baseAxes(ox, oy, 300, 300, '', 'power ratio');
  b += t(ox + 150, oy + 58, 'wind speed ratio', { size: 17, weight: 700, anchor: 'middle' });
  const pts = []; for (let x = 0; x <= 2.0001; x += 0.02) pts.push([ox + x * sx, oy - x ** 3 * sy]);
  b += poly(pts, C.rust, 4.5);
  for (const [x, lab, vl, dx, dy, an] of [[0.75, '0.75', '× 0.42', -12, -12, 'end'], [1, '1', '× 1', -14, -16, 'end'], [1.5, '1.5', '× 3.4', -14, -12, 'end'], [2, '2', '× 8', -14, -10, 'end']]) {
    const px = ox + x * sx, py = oy - x ** 3 * sy;
    b += dash(px, py, px, oy, C.muted, 2) + dot(px, py, C.mustard, 8);
    b += t(px, oy + 24, lab, { size: 16, weight: 700, anchor: 'middle' });
    b += t(px + dx, py + dy, vl, { size: 16, weight: 700, anchor: an, fill: C.tealDark });
  }
  b += t(670, 568, 'Double the speed: eight times the power.', { size: 16, fill: C.muted, anchor: 'middle' });
  add('01-swept-area-cube-law',
    svg(900, 610, 'Wind power depends on swept area and the cube of speed', b),
    'Left, a swept circle of radius r, the blade length, with wind arrows entering it; the maximum power is one half pi r squared rho v cubed. Right, a graph of power ratio against wind speed ratio, a rising cubic curve with marked points: speed times 0.75 gives power times 0.42, times 1 gives 1, times 1.5 gives 3.4, and times 2 gives 8.',
    'Maximum power depends on the swept area πr² and on the cube of the wind speed.',
    '## The equation as a flow of kinetic energy');
}
