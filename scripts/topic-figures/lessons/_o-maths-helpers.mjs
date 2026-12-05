// Shared helpers for the Cambridge O Level Mathematics (4024) revision-notes figures.
import assert from 'node:assert/strict';
import { C, svg, panel, t, tl, arrow, path, badge } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export { assert, C, svg, panel, t, tl, arrow, path, badge, axes, dash, line, dot, rect, note };
export const W = 900;
export const f2 = (v) => +v.toFixed(2);
export const near = (a, b, eps = 1e-6) => Math.abs(a - b) < eps;
export const rad = (d) => (d * Math.PI) / 180;
export const deg = (r) => (r * 180) / Math.PI;

export const poly = (pts, fill = 'none', stroke = C.ink, w = 3) =>
  `<polygon points="${pts.map((p) => p.map(f2).join(',')).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
export const polyline = (pts, stroke = C.ink, w = 3, extra = '') =>
  `<polyline points="${pts.map((p) => p.map(f2).join(',')).join(' ')}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
export const circle = (cx, cy, r, fill = 'none', stroke = C.ink, w = 3) =>
  `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
// Point at math angle a (degrees, anticlockwise from +x) on a circle; screen y points down.
export const pol = (cx, cy, r, a) => [cx + r * Math.cos(rad(a)), cy - r * Math.sin(rad(a))];
export function arc(cx, cy, r, a0, a1, col = C.rust, w = 3) {
  const p0 = pol(cx, cy, r, a0), p1 = pol(cx, cy, r, a1);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `<path d="M${f2(p0[0])},${f2(p0[1])} A${r},${r} 0 ${large} 0 ${f2(p1[0])},${f2(p1[1])}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
}
// Closed filled wedge (sector) from angle a0 to a1 anticlockwise.
export function wedge(cx, cy, r, a0, a1, fill = C.cream, stroke = C.olive) {
  const p0 = pol(cx, cy, r, a0), p1 = pol(cx, cy, r, a1);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `<path d="M${f2(cx)},${f2(cy)} L${f2(p0[0])},${f2(p0[1])} A${r},${r} 0 ${large} 0 ${f2(p1[0])},${f2(p1[1])} Z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
}
export function rightMark(P, u, v, s = 16, col = C.ink) {
  const a = [P[0] + u[0] * s, P[1] + u[1] * s], b = [P[0] + (u[0] + v[0]) * s, P[1] + (u[1] + v[1]) * s], c = [P[0] + v[0] * s, P[1] + v[1] * s];
  return polyline([a, b, c], col, 2.5);
}
export const unit = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
export const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
export const label = (x, y, s, o = {}) => t(x, y, s, { size: 18, weight: 700, anchor: 'middle', ...o });
export const fig = (name, after, svgText, alt, caption) => ({ name, after, svg: svgText, alt, caption });
export const box = (cx, cy, w, h, lines, { fill = '#ffffff', edge = C.panelEdge, size = 18, weight = 700, color = C.ink } = {}) => {
  const lh = size * 1.3;
  const top = cy - ((lines.length - 1) * lh) / 2 + size * 0.34;
  return `<rect x="${f2(cx - w / 2)}" y="${f2(cy - h / 2)}" rx="12" width="${w}" height="${h}" fill="${fill}" stroke="${edge}" stroke-width="2.5"/>` +
    lines.map((s, i) => t(cx, top + i * lh, s, { size, weight, anchor: 'middle', fill: color })).join('');
};

// A worked-solution panel. rows: strings or [text, {fill, weight, size}]; returns {svg, height}
export function steps(x, y, w, rows, { size = 22, lh = 38, head = true } = {}) {
  const h = rows.length * lh + 30;
  let s = panel(x, y, w, h);
  rows.forEach((r, i) => {
    const [txt, o = {}] = Array.isArray(r) ? r : [r];
    s += t(x + 24, y + 20 + lh * (i + 0.7), txt, { size, weight: head && i === 0 ? 700 : 400, ...o });
  });
  return { svg: s, height: h };
}

// Cartesian grid with axes, ticks and number labels. Returns {svg, X, Y}.
export function cart({ ox, oy, sx, sy, xmin, xmax, ymin, ymax, xstep = 1, ystep = 1, grid = true, xl = 'x', yl = 'y', lab = true, size = 16, edge = false }) {
  const X = (x) => f2(ox + x * sx), Y = (y) => f2(oy - y * sy);
  let s = '';
  if (grid) {
    for (let x = Math.ceil(xmin / xstep) * xstep; x <= xmax + 1e-9; x += xstep) s += `<line x1="${X(x)}" y1="${Y(ymin)}" x2="${X(x)}" y2="${Y(ymax)}" stroke="#dbe5e3" stroke-width="1.5"/>`;
    for (let y = Math.ceil(ymin / ystep) * ystep; y <= ymax + 1e-9; y += ystep) s += `<line x1="${X(xmin)}" y1="${Y(y)}" x2="${X(xmax)}" y2="${Y(y)}" stroke="#dbe5e3" stroke-width="1.5"/>`;
  }
  s += `<line x1="${X(xmin)}" y1="${Y(0)}" x2="${X(xmax) + 8}" y2="${Y(0)}" stroke="${C.ink}" stroke-width="2.5" marker-end="url(#ah)"/>`;
  s += `<line x1="${X(0)}" y1="${Y(ymin)}" x2="${X(0)}" y2="${Y(ymax) - 8}" stroke="${C.ink}" stroke-width="2.5" marker-end="url(#ah)"/>`;
  if (lab) {
    for (let x = Math.ceil(xmin / xstep) * xstep; x <= xmax + 1e-9; x += xstep) if (Math.abs(x) > 1e-9 || edge) s += t(X(x), (edge ? Y(ymin) : Y(0)) + 22, String(+x.toFixed(6)).replace('-', '\u2212'), { size, anchor: 'middle', fill: C.muted });
    for (let y = Math.ceil(ymin / ystep) * ystep; y <= ymax + 1e-9; y += ystep) if (Math.abs(y) > 1e-9 || edge) s += t((edge ? X(xmin) - 8 : X(0) - 14), Y(y) + 5, String(+y.toFixed(6)).replace('-', '\u2212'), { size, anchor: 'end', fill: C.muted });
    s += t(X(xmax) + 12, Y(0) + 40, xl, { size: 18, weight: 700, anchor: 'end', italic: true });
    s += t(X(0) + 12, Y(ymax) - 12, yl, { size: 18, weight: 700, italic: true });
  }
  return { svg: s, X, Y };
}
// Plot y=f(x) as a polyline sampled on [a,b]; clip to the y-range of the plot.
export function curve(f, a, b, X, Y, { n = 120, stroke = C.rust, w = 4, ymin = -1e9, ymax = 1e9 } = {}) {
  const pts = [];
  for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n, y = f(x); if (y >= ymin - 1e-9 && y <= ymax + 1e-9) pts.push([X(x), Y(y)]); }
  return polyline(pts, stroke, w);
}

// ---- tiny maths typesetter: parts are strings or {n, d} stacked fractions. Returns {svg, w}.
const cw = (ch) => (/[0-9]/.test(ch) ? 0.56 : /[+\u2212=\u00d7\u00f7<>\u2264\u2265]/.test(ch) ? 0.6 : ch === ' ' ? 0.28 : /[()\[\]]/.test(ch) ? 0.34 : /[.,:;]/.test(ch) ? 0.28 : /[ilI|]/.test(ch) ? 0.25 : /[mwMW]/.test(ch) ? 0.8 : /[A-Z]/.test(ch) ? 0.68 : 0.54);
export const tw = (s, size) => [...s.replace(/<[^>]*>/g, '')].reduce((a, ch) => a + cw(ch), 0) * size;
export function row(x, y, parts, { size = 24, fill = C.ink, weight = 400, gap = 0.3 } = {}) {
  let s = '', cx = x;
  for (const p of parts) {
    if (typeof p === 'string') {
      const lead = p.length - p.trimStart().length, trail = p.length - p.trimEnd().length, body = p.trim();
      cx += lead * gap * size;
      if (body) { s += t(f2(cx), y, body, { size, fill, weight }); cx += tw(body, size); }
      cx += trail * gap * size;
    } else {
      const wn = tw(p.n, size), wd = tw(p.d, size), w = Math.max(wn, wd) + 12, mid = cx + w / 2;
      s += t(f2(mid), y - size * 0.62, p.n, { size, fill, weight, anchor: 'middle' });
      s += '<line x1="' + f2(cx) + '" y1="' + f2(y - size * 0.34) + '" x2="' + f2(cx + w) + '" y2="' + f2(y - size * 0.34) + '" stroke="' + fill + '" stroke-width="2"/>';
      s += t(f2(mid), y + size * 0.82, p.d, { size, fill, weight, anchor: 'middle' });
      cx += w;
    }
  }
  return { svg: s, w: cx - x };
}

// A dot on a cart() grid with an optional label offset (dx, dy in px).
export function markPoint(g, x, y, text, { dx = 10, dy = -10, anchor = 'start', fill = C.mustard, size = 18, r = 8, weight = 700, tfill = C.ink } = {}) {
  let s = `<circle cx="${g.X(x)}" cy="${g.Y(y)}" r="${r}" fill="${fill}" stroke="${C.ink}" stroke-width="2.5"/>`;
  if (text) s += t(g.X(x) + dx, g.Y(y) + dy, text, { size, weight, anchor, fill: tfill });
  return s;
}
export const cross = (cx, cy, s = 7, col = C.ink, w = 3) => `<path d="M${f2(cx - s)},${f2(cy - s)} L${f2(cx + s)},${f2(cy + s)} M${f2(cx - s)},${f2(cy + s)} L${f2(cx + s)},${f2(cy - s)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
export const mn = (v) => String(v).replace('-', '\u2212');

// Text with a power: parts are strings, or [base, exponent] pairs drawn with a raised, smaller exponent. Returns {svg, w}.
export function pw(x, y, parts, { size = 28, fill = C.ink, weight = 400, anchor = 'start' } = {}) {
  const es = Math.round(size * 0.75);
  const widths = parts.map((p) => (typeof p === 'string' ? tw(p, size) : tw(p[0], size) + tw(p[1], es) + 2));
  const total = widths.reduce((a, b) => a + b, 0);
  let cx = anchor === 'middle' ? x - total / 2 : anchor === 'end' ? x - total : x, s = '';
  parts.forEach((p, i) => {
    if (typeof p === 'string') { const lead = p.length - p.trimStart().length; if (p.trim()) s += t(f2(cx + lead * 0.28 * size), y, p.trim(), { size, fill, weight }); }
    else {
      s += t(f2(cx), y, p[0], { size, fill, weight });
      s += t(f2(cx + tw(p[0], size) + 1), y - size * 0.42, p[1], { size: es, fill, weight });
    }
    cx += widths[i];
  });
  return { svg: s, w: total };
}
