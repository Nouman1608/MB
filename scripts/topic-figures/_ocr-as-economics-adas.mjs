// AD/AS and supply-demand panel helpers for the OCR AS Level Economics (H060) figures.
import { C, t, panel, path, axes, axesLow, dot, mkPlot, lab, guides, adF, asF, cross } from './_ocr-as-economics-helpers.mjs';

// Curve clipped to the plot box; returns { svg, first, last } with first/last visible points.
export function crvClip(p, f, col, sw = 4, umin = 0.03, umax = 0.97, vmin = 0.03, vmax = 0.95) {
  const pts = [];
  for (let i = 0; i <= 300; i++) { const u = umin + ((umax - umin) * i) / 300; const v = f(u); if (v >= vmin && v <= vmax) pts.push([u, v]); }
  const d = pts.map(([u, v], i) => `${i ? 'L' : 'M'}${p.X(u).toFixed(1)},${p.Y(v).toFixed(1)}`).join(' ');
  return { svg: path(d, { stroke: col, w: sw }), first: pts[0], last: pts[pts.length - 1] };
}

// One mini AD/AS panel. kind: 'AD' | 'SRAS'; s: shift in Y (+ right, - left).
export function adasPanel(x, y, w, h, kind, s, title, result) {
  const a = 0.95, b = 0.8, c = 0.15, d = 0.8;
  const p = mkPlot(x + 64, y + h - 74, w - 130, h - 74 - 100);
  const ad0 = adF(a, b), as0 = asF(c, d);
  const ad1 = kind === 'AD' ? adF(a, b, s) : ad0, as1 = kind === 'SRAS' ? asF(c, d, s) : as0;
  const e0 = cross(ad0, as0), e1 = cross(ad1, as1);
  const out = [panel(x, y, w, h)];
  out.push(t(x + w / 2, y + 32, title, { size: 21, weight: 700, anchor: 'middle' }));
  out.push(t(x + w / 2, y + 58, result, { size: 16, fill: C.muted, anchor: 'middle' }));
  out.push(axesLow(p.x0, p.y0, p.w, p.h, 'Real output', 'Price level'));
  const A0 = crvClip(p, ad0, C.blue, 4, 0.03, 0.97, 0.08);
  const S0 = crvClip(p, as0, C.tealDark, 4, 0.03, 0.97, 0.08);
  out.push(A0.svg, S0.svg);
  let A1, S1;
  if (kind === 'AD') { A1 = crvClip(p, ad1, C.rust, 4, 0.03, 0.97, 0.08); out.push(A1.svg); } else { S1 = crvClip(p, as1, C.rust, 4, 0.03, 0.97, 0.08); out.push(S1.svg); }
  out.push(guides(p, e0.u, e0.v, 'Y1', 'P1'), guides(p, e1.u, e1.v, 'Y2', 'P2'));
  out.push(dot(p.X(e0.u), p.Y(e0.v), C.mustard, 8), dot(p.X(e1.u), p.Y(e1.v), C.mustard, 8));
  out.push(lab(p.X(A0.last[0]) + 8, p.Y(A0.last[1]) + 6, kind === 'AD' ? 'AD1' : 'AD', C.blue, 17));
  out.push(lab(p.X(S0.last[0]) + 8, p.Y(S0.last[1]) + 6, kind === 'AD' ? 'SRAS' : 'SRAS1', C.tealDark, 17));
  if (kind === 'AD') out.push(lab(p.X(A1.last[0]) + 8, p.Y(A1.last[1]) + 6, 'AD2', C.rust, 17));
  else if (s < 0) out.push(lab(p.X(S1.last[0]) - 6, p.Y(S1.last[1]) - 12, 'SRAS2', C.rust, 17, 'end'));
  else out.push(lab(p.X(S1.last[0]) + 8, p.Y(S1.last[1]) + 6, 'SRAS2', C.rust, 17));
  return out.join('\n');
}
