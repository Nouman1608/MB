// Shared helpers for the Cambridge A Level Mathematics (9709) topic figures.
// Everything is drawn from exactly computed coordinates: curves are sampled from the real function,
// and each figure asserts the numbers it prints.
import assert from 'node:assert/strict';
import { C, t } from './style.mjs';

export const W = 900;
export const f1 = (v) => (Math.round(v * 10) / 10).toString();
export const near = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, `expected ${a} ~ ${b}`);

// Standard normal functions (erf by high-precision series/continued fraction; good to ~1e-12).
export function erf(x) {
  const s = Math.sign(x); x = Math.abs(x);
  if (x < 3) { let sum = x, term = x; for (let n = 1; n < 100; n++) { term *= -x * x / n; sum += term / (2 * n + 1); } return s * 2 / Math.sqrt(Math.PI) * sum; }
  // erfc continued fraction for large x
  let f = 0; for (let k = 60; k >= 1; k--) f = k / 2 / (x + f);
  return s * (1 - Math.exp(-x * x) / Math.sqrt(Math.PI) / (x + f));
}
export const Phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2));
export const phi = (z) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
export function PhiInv(p) { let lo = -10, hi = 10; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
export function bisect(f, a, b) { let fa = f(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = f(m); if ((fm < 0) === (fa < 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; }

// Map data coordinates to a pixel box. (x0, y0) is the box's bottom-left corner in pixels.
export function frame(x0, y0, w, h, xmin, xmax, ymin, ymax) {
  const X = (x) => x0 + ((x - xmin) / (xmax - xmin)) * w;
  const Y = (y) => y0 - ((y - ymin) / (ymax - ymin)) * h;
  return { X, Y, x0, y0, w, h, xmin, xmax, ymin, ymax };
}

// Axes through the data origin (or given crossing), with arrowheads.
export function axesAt(g, { cx = 0, cy = 0, xl = 'x', yl = 'y', xlOff = [0, 34], ylOff = [14, 0] } = {}) {
  const ax = Math.max(g.xmin, Math.min(g.xmax, cx)), ay = Math.max(g.ymin, Math.min(g.ymax, cy));
  return [
    `<line x1="${g.X(g.xmin)}" y1="${g.Y(ay)}" x2="${g.X(g.xmax)}" y2="${g.Y(ay)}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`,
    `<line x1="${g.X(ax)}" y1="${g.Y(g.ymin)}" x2="${g.X(ax)}" y2="${g.Y(g.ymax)}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`,
    t(g.X(g.xmax) + xlOff[0], g.Y(ay) + xlOff[1], xl, { size: 18, weight: 700, anchor: 'end' }),
    t(g.X(ax) + ylOff[0], g.Y(g.ymax) + ylOff[1] + 4, yl, { size: 18, weight: 700, anchor: 'start' }),
  ].join('');
}

// A polyline sampled from f on [a, b], clipped to the frame's y-range by dropping out-of-range samples.
export function curve(g, f, a, b, { n = 240, stroke = C.blue, w = 4.5, ymin = g.ymin, ymax = g.ymax, fill = 'none' } = {}) {
  const segs = []; let cur = [];
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n, y = f(x);
    if (Number.isFinite(y) && y >= ymin && y <= ymax) cur.push([x, y]);
    else if (cur.length) { segs.push(cur); cur = []; }
  }
  if (cur.length) segs.push(cur);
  return segs.map((s) => `<path d="M${s.map(([x, y]) => `${f1(g.X(x))},${f1(g.Y(y))}`).join(' L')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`).join('');
}

// Filled area between y=lo(x) and y=hi(x) over [a, b].
export function area(g, hi, lo, a, b, fill, { n = 120, opacity = 0.55 } = {}) {
  const top = [], bot = [];
  for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; top.push(`${f1(g.X(x))},${f1(g.Y(hi(x)))}`); bot.push(`${f1(g.X(x))},${f1(g.Y(lo(x)))}`); }
  return `<path d="M${top.join(' L')} L${bot.reverse().join(' L')} Z" fill="${fill}" fill-opacity="${opacity}" stroke="none"/>`;
}

export const poly = (pts, fill, stroke = 'none', sw = 0, opacity = 1) =>
  `<polygon points="${pts.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ')}" fill="${fill}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;

export const circle = (cx, cy, r, { fill = 'none', stroke = C.ink, w = 3 } = {}) =>
  `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;

// tick label on an axis
export const xtick = (g, x, label, y = 0, { size = 16, dy = 24 } = {}) =>
  `<line x1="${g.X(x)}" y1="${g.Y(y) - 5}" x2="${g.X(x)}" y2="${g.Y(y) + 5}" stroke="${C.ink}" stroke-width="2.5"/>` + t(g.X(x), g.Y(y) + dy, label, { size, anchor: 'middle' });
export const ytick = (g, y, label, x = 0, { size = 16, dx = -12 } = {}) =>
  `<line x1="${g.X(x) - 5}" y1="${g.Y(y)}" x2="${g.X(x) + 5}" y2="${g.Y(y)}" stroke="${C.ink}" stroke-width="2.5"/>` + t(g.X(x) + dx, g.Y(y) + 5, label, { size, anchor: 'end' });

// Standard normal-shaped density as a function of x for N(mu, sd^2)
export const normPdf = (mu, sd) => (x) => phi((x - mu) / sd) / sd;

export { C, t };
