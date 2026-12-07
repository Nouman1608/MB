import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, ax, P, tag, rect, fcurve } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-thermal-equilibrium');
export { slug, figures };
{
  let b = panel(30, 100, 500, 470) + panel(550, 100, 320, 470);
  b += t(280, 138, 'Final temperature of the mixture', { size: 19, weight: 700, anchor: 'middle' });
  const ox = 120, oy = 460, ty = (th) => oy - (th - 10) * 3.0;
  b += ax(ox, oy, 380, 270, 'time', 'θ / °C', { dy: 40 });
  const cu = [], wa = [];
  for (let i = 0; i <= 60; i++) { const u = i / 60, e = Math.exp(-7 * u); cu.push([ox + 20 + u * 330, ty(24 + 71 * e)]); wa.push([ox + 20 + u * 330, ty(24 - 4 * e)]); }
  b += poly(cu, C.rust, 4.5) + poly(wa, C.blue, 4.5);
  b += dash(ox, ty(24), ox + 352, ty(24), C.muted, 2);
  for (const [v, l] of [[95, '95'], [20, '20']]) b += line(ox - 6, ty(v), ox + 6, ty(v), C.ink, 2.5) + t(ox - 14, ty(v) + 6, l, { size: 16, weight: 700, anchor: 'end' });
  b += t(ox + 360, ty(24) + 5, '24', { size: 16, weight: 700, anchor: 'start' });
  b += line(ox + 150, 204, ox + 190, 204, C.rust, 4.5) + t(ox + 200, 210, 'copper block (0.20 kg)', { size: 15, weight: 700, fill: C.rust });
  b += line(ox + 150, 232, ox + 190, 232, C.blue, 4.5) + t(ox + 200, 238, 'water (0.30 kg)', { size: 15, weight: 700, fill: C.blue });
  b += line(ox + 150, 260, ox + 190, 260, C.muted, 2.5) + t(ox + 200, 266, 'final θ = 24 °C', { size: 15, weight: 700 });
  b += t(280, 548, 'schematic: both reach the same temperature', { size: 15, fill: C.muted, anchor: 'middle' });
  // right: mc bars
  b += t(710, 138, 'Energy needed per kelvin', { size: 19, weight: 700, anchor: 'middle' });
  const by = 420, sc = 0.16;
  b += rect(620, by - 77 * sc, 60, 77 * sc, C.rust, C.ink, 2.5) + rect(740, by - 1260 * sc, 60, 1260 * sc, C.blue, C.ink, 2.5);
  b += `<line x1="590" y1="${by}" x2="830" y2="${by}" stroke="${C.ink}" stroke-width="3"/>`;
  b += t(650, by + 26, 'copper', { size: 16, weight: 700, anchor: 'middle' }) + t(770, by + 26, 'water', { size: 16, weight: 700, anchor: 'middle' });
  b += t(650, by - 77 * sc - 10, '77 J K⁻¹', { size: 15, weight: 700, anchor: 'middle' }) + t(770, by - 1260 * sc - 10, '1260 J K⁻¹', { size: 15, weight: 700, anchor: 'middle' });
  b += t(710, 490, 'the final temperature is closer to the', { size: 14.5, fill: C.muted, anchor: 'middle' }) + t(710, 510, 'start of the body with the larger mc', { size: 14.5, fill: C.muted, anchor: 'middle' });
  add('01-mixing-and-equilibrium-temperature',
    svg(900, 600, 'Thermal equilibrium', b),
    'Left: temperature against time for a 0.20 kg copper block starting at 95 degrees Celsius and 0.30 kg of water starting at 20 degrees, both curves meeting at a dashed line at 24 degrees Celsius. Right: bar chart of energy needed per kelvin, 77 joules per kelvin for the copper and 1260 joules per kelvin for the water.',
    'A 0.20 kg copper block at 95 °C placed in 0.30 kg of water at 20 °C reaches thermal equilibrium at 24 °C, much nearer the water’s starting temperature because the water needs 1260 J K⁻¹ compared with 77 J K⁻¹.',
    '## Calculating the equilibrium temperature');
}
