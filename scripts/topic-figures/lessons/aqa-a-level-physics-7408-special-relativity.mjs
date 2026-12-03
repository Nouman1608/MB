import { C, svg, panel, t, line, dash, poly, box, baseAxes, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-special-relativity');
export { slug, figures };

// 01 mass-speed and kinetic energy-speed graphs
{
  const sx = 300, sy = 52; // px per c, px per unit above 1 (mass) or per m0c^2 (energy)
  const g = (b) => 1 / Math.sqrt(1 - b * b);
  const top = 270;
  let s = panel(30, 110, 410, 400) + panel(460, 110, 410, 400);
  const asym = (ox, oy) => dash(ox + sx, oy, ox + sx, oy - 285, C.muted, 2.5) + t(ox + sx, oy + 28, 'c', { size: 18, weight: 700, anchor: 'middle' });
  {
    const ox = 80, oy = 450;
    s += t(235, 145, 'mass against speed', { size: 20, weight: 700, anchor: 'middle' });
    s += baseAxes(ox, oy, 340, 300, 'v', 'm');
    s += asym(ox, oy);
    const pts = [];
    for (let b = 0; b <= 0.975; b += 0.01) pts.push([ox + b * sx, oy - 120 - (g(b) - 1) * sy]);
    s += poly(pts, C.rust, 5);
    s += t(ox - 8, oy - 120 + 6, 'm₀', { size: 18, weight: 700, anchor: 'end' });
    s += dash(ox, oy - 120, ox + 40, oy - 120, C.muted, 2);
    s += t(ox + 30, oy - 140, 'flat at m₀ at low speed', { size: 16, weight: 700, fill: C.tealDark });
    s += t(ox + 20, 240, 'rises to infinity', { size: 16, weight: 700, fill: C.rust }) + t(ox + 20, 260, 'as v → c', { size: 16, weight: 700, fill: C.rust });
  }
  {
    const ox = 510, oy = 450;
    s += t(665, 145, 'kinetic energy against speed', { size: 20, weight: 700, anchor: 'middle' });
    s += baseAxes(ox, oy, 340, 300, 'v', 'E<tspan baseline-shift="sub" font-size="0.7em">k</tspan>');
    s += asym(ox, oy);
    const rel = [], cls = [];
    for (let b = 0; b <= 0.975; b += 0.01) rel.push([ox + b * sx, oy - (g(b) - 1) * sy]);
    for (let b = 0; b <= 0.975; b += 0.01) cls.push([ox + b * sx, oy - 0.5 * b * b * sy]);
    s += poly(cls, C.tealDark, 3.5).replace('stroke-linecap="round"', 'stroke-linecap="round" stroke-dasharray="9 6"');
    s += poly(rel, C.rust, 5);
    s += t(ox + 30, 240, 'steep rise towards', { size: 16, weight: 700, fill: C.rust }) + t(ox + 30, 260, 'infinity as v → c', { size: 16, weight: 700, fill: C.rust });
    s += t(ox + 40, oy - 75, '½m₀v²: matches at low v', { size: 16, weight: 700, fill: C.tealDark });
  }
  s += box(30, 525, 840, 90, ['Mass is flat at m₀ and rises to infinity as v → c; so does kinetic energy.', 'At low speed E<tspan baseline-shift="sub" font-size="0.7em">k</tspan> matches ½m₀v² (dashed), then rises steeply towards the asymptote at c.'], { size: 17, weight: 600, lh: 30 });
  add('01-mass-energy-graphs',
    svg(900, 640, 'Relativistic mass and kinetic energy', s),
    'Left: graph of mass against speed. The curve is flat at the rest mass m₀ at low speed and rises towards infinity as v approaches c, shown by a dashed asymptote. Right: graph of kinetic energy against speed. The relativistic curve follows the dashed classical curve ½m₀v² at low speed, then rises steeply towards infinity as v approaches c.',
    'Mass and kinetic energy both rise without limit as v approaches c; at low speed the kinetic energy matches ½m₀v².',
    '## 3.12.3.5 Mass and energy');
}
