import { C, svg, panel, t, line, dot, rect, ray, box, dim, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-electric-fields');
export { slug, figures };

// 01 electron deflected between charged plates
{
  const k = 100 / 480 ** 2, x0 = 140, x1 = 620, y0 = 330;
  const py = (x) => y0 - k * (x - x0) ** 2;
  let s = panel(30, 110, 840, 365);
  s += rect(x0, 160, x1 - x0, 10, C.rust, C.ink, 2) + rect(x0, 420, x1 - x0, 10, C.blue, C.ink, 2);
  s += t(x1 + 14, 172, '+', { size: 26, weight: 700, fill: C.rust }) + t(x1 + 14, 434, '−', { size: 28, weight: 700, fill: C.blue });
  // field arrows (+ to −), clear of the path
  for (const x of [200, 300, 400, 500, 580]) s += ray(x, 182, x, 222, C.tealDark, 3) + ray(x, 350, x, 405, C.tealDark, 3);
  s += t(214, 205, 'E', { size: 20, weight: 700, fill: C.tealDark });
  // particle path
  let d = '';
  for (let x = x0; x <= x1; x += 4) d += (d ? 'L' : 'M') + x + ',' + py(x).toFixed(1);
  s += `<path d="M62,${y0} L${x0},${y0}" fill="none" stroke="${C.ink}" stroke-width="4"/>`;
  s += `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="4"/>`;
  const slope = 2 * k * (x1 - x0), ye = py(x1), xe = 800;
  s += line(x1, ye, xe, ye - slope * (xe - x1), C.ink, 4);
  s += ray(x1 + 120, ye - slope * 120, x1 + 150, ye - slope * 150, C.ink, 4);
  s += dot(62, y0, C.mustard, 9) + t(62, y0 + 34, 'electron', { size: 16, weight: 700, anchor: 'middle' });
  s += ray(76, y0 - 30, 124, y0 - 30, C.ink, 3) + t(100, y0 - 40, 'v', { size: 18, weight: 700, anchor: 'middle' });
  // force on the electron (towards the + plate)
  const fx = 380;
  s += ray(fx, py(fx) - 6, fx, py(fx) - 56, C.rust, 4) + t(fx + 12, py(fx) - 30, 'force QE', { size: 17, weight: 700, fill: C.rust });
  s += dim(x0, 448, x1, 448, 'plate length L', { ly: 468 });
  s += t(705, 305, 'no force after the plates:', { size: 16, weight: 700, anchor: 'middle' }) + t(705, 325, 'straight line', { size: 16, weight: 700, anchor: 'middle' });
  s += box(30, 490, 840, 100, ['Along the plates: no force, so constant velocity.', 'Across the plates: constant force QE, so uniform acceleration a = QE/m.', 'Path between the plates is a parabola; an electron deflects towards the positive plate.'], { size: 17, weight: 600, lh: 28 });
  add('01-deflection-between-plates',
    svg(900, 615, 'A charged particle crossing a uniform field', s),
    'An electron enters at right angles to a uniform electric field between a positive top plate and a negative bottom plate. The field points from the positive plate to the negative plate. The electron travels at constant velocity along the plates, feels a constant force QE towards the positive plate, follows a parabola between the plates, then moves in a straight line after leaving them.',
    'A particle entering a uniform field at right angles moves at constant velocity along the plates and accelerates uniformly across them, giving a parabolic path.',
    '## Deflecting charged particles');
}
