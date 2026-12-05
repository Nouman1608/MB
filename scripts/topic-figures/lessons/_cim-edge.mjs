// Tick labels placed on the frame edge (bottom and left) so lines drawn inside the plane never cross them.
import { halo, t } from './_igcse-maths-cam-helpers.mjs';
const f = (v) => String(Math.round(v * 100) / 100).replace('-', '−');
export function edge({ X, Y, xmin, xmax, ymin, ymax, lx = 1, ly = 1, size = 15, skipX = [], skipY = [], xl = 'x', yl = 'y', xdy = 22 }) {
  let s = '';
  for (let v = Math.ceil(xmin / lx) * lx; v <= xmax + 1e-9; v += lx) if (!skipX.includes(Math.round(v * 100) / 100)) s += halo(X(v), Y(ymin) + xdy, f(v), { size, anchor: 'middle' });
  for (let v = Math.ceil(ymin / ly) * ly; v <= ymax + 1e-9; v += ly) if (!skipY.includes(Math.round(v * 100) / 100)) s += halo(X(xmin) - 10, Y(v) + 5, f(v), { size, anchor: 'end' });
  s += t(X(xmax) + 22, Y(0) + 6, xl, { size: 18, weight: 700, anchor: 'start', italic: true });
  s += t(X(0) + 12, Y(ymax) - 18, yl, { size: 18, weight: 700, anchor: 'start', italic: true });
  return s;
}
