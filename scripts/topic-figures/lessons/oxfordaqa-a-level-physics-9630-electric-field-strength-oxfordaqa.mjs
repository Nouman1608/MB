import { C, svg, panel, t, line, dash, ray, poly, rect, ang, arrow, dot, rt, dim, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-electric-field-strength-oxfordaqa');
export { slug, figures };

{
  const x0 = 180, x1 = 540, yTop = 170, yBot = 370, yIn = 235;
  const k = 105 / ((x1 - x0) ** 2); // parabola y = k x^2 (px)
  const Y = (x) => yIn + k * (x - x0) ** 2;
  let b = panel(30, 100, 840, 490);
  // plates
  b += rect(x0 - 20, yTop - 14, x1 - x0 + 40, 14, C.rust, C.ink, 2.5) + rect(x0 - 20, yBot, x1 - x0 + 40, 14, C.tealDark, C.ink, 2.5);
  b += t(x0 - 34, yTop - 2, '+ plate', { size: 16, weight: 700, anchor: 'end' }) + t(x0 - 34, yBot + 12, '− plate', { size: 16, weight: 700, anchor: 'end' });
  // uniform field lines from + to − (parallel, equally spaced)
  for (const x of [250, 330, 410, 490]) b += arrow(x, yTop + 6, x, yBot - 6, { color: C.muted, w: 2, marker: 'ah' });
  b += t(630, yTop + 56, 'uniform field E', { size: 17, weight: 700, fill: C.muted, anchor: 'start' });
  // particle path: parabola between the plates, then a straight line
  const pts = [];
  for (let x = x0; x <= x1; x += 6) pts.push([x, Y(x)]);
  pts.push([x1, Y(x1)]);
  b += poly(pts, C.ink, 5);
  const slope = 2 * k * (x1 - x0);
  const ex = 710, ey = Y(x1) + slope * (ex - x1);
  b += ray(x1, Y(x1), ex, ey, C.ink, 5);
  b += dot(x0, yIn, C.mustard, 9);
  b += ray(70, yIn, x0 - 12, yIn, C.rust, 4.5) + t(100, yIn - 14, 'v', { size: 22, weight: 700, fill: C.rust });
  b += dash(x1, Y(x1), 740, Y(x1), C.muted, 2);
  b += ang(x1, Y(x1), 52, 0, Math.atan(slope), '', 0, 0);
  b += rt(x1 + 66, Y(x1) + 22, 'tan^{−1}(at/v)', { size: 17, weight: 700 });
  b += dim(x0, 418, x1, 418, 'L', { color: C.ink, size: 20, ly: 408 });
  b += t(70, yIn + 36, 'charge Q (positive', { size: 15, fill: C.muted }) + t(70, yIn + 54, 'shown)', { size: 15, fill: C.muted });
  // notes
  b += t(60, 478, 'Along the plates: no force, constant velocity v, time t = L/v', { size: 17, weight: 700 });
  b += rt(60, 508, 'Across the plates: force QE, constant, so uniform acceleration a = QE/m from zero', { size: 17, weight: 700 });
  b += rt(60, 538, 'Sideways displacement y = ½at^{2}; path between the plates is a parabola, straight line after', { size: 17 });
  b += t(60, 566, 'Weight is negligible for subatomic particles.', { size: 16, fill: C.muted });
  add('01-charged-particle-between-plates',
    svg(900, 620, 'Charged particle entering a uniform field', b),
    'A charged particle enters at speed v between two horizontal parallel plates, the upper plate positive and the lower negative, with a uniform field E between them. It moves at constant velocity along the plates and accelerates uniformly across them, so its path between the plates is a parabola; after leaving it follows a straight line at angle tan to the minus one of at over v to its original direction. Notes: along the plates no force and time t = L/v; across the plates force QE and acceleration a = QE/m; sideways displacement y = one half a t squared.',
    'A charged particle entering a uniform field at right angles follows a parabola between the plates and a straight line afterwards.',
    '## A charged particle entering at right angles');
}
