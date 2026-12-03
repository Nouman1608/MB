// Helpers shared by the AQA A-level Physics (7408) figure scripts.
import { C, svg, panel, t, tl, arrow, path, dash, line, dot, rect, circ, poly, ray, dim, sine, box, hatch, ang, make, baseAxes } from './oxfordaqa-igcse-physics-helpers.mjs';
export { C, svg, panel, t, tl, arrow, path, dash, line, dot, rect, circ, poly, ray, dim, sine, box, hatch, ang, make, baseAxes };

// polyline of y=f(x) mapped to pixels: x from a..b data, origin px (ox,oy), scales sx,sy (px per unit; y up)
export const curve = (f, a, b, ox, oy, sx, sy, col = C.rust, w = 4, n = 80) => {
  const pts = [];
  for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; pts.push([ox + x * sx, oy - f(x) * sy]); }
  return poly(pts, col, w);
};
export const resistor = (x, y, w = 60, h = 22, horizontal = true) => horizontal
  ? rect(x, y - h / 2, w, h, '#ffffff', C.ink, 3)
  : rect(x - h / 2, y, h, w, '#ffffff', C.ink, 3);
// capacitor symbol: two plates, vertical plates on horizontal wire centred (cx,cy)
export const capH = (cx, cy, gap = 14, hh = 24) => line(cx - gap / 2, cy - hh, cx - gap / 2, cy + hh, C.ink, 4) + line(cx + gap / 2, cy - hh, cx + gap / 2, cy + hh, C.ink, 4);
