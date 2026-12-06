// Helpers for IB AA 4.8-4.14 figures: binomial and normal calculations (independent implementations).
export const choose = (n, r) => { let c = 1; for (let i = 1; i <= r; i++) c = (c * (n - r + i)) / i; return c; };
export const binP = (n, p, r) => choose(n, r) * p ** r * (1 - p) ** (n - r);
export const binCdf = (n, p, r) => { let s = 0; for (let i = 0; i <= r; i++) s += binP(n, p, i); return s; };
// erf via series / continued fraction-free high accuracy (Abramowitz-Stegun 7.1.26 is only 1e-7, use series)
export function erf(x) {
  const a = Math.abs(x);
  let r;
  if (a < 3) { let sum = a, term = a; for (let n = 1; n < 200; n++) { term *= -a * a / n; sum += term / (2 * n + 1); } r = (2 / Math.sqrt(Math.PI)) * sum; }
  else { let f = 0; for (let k = 60; k >= 1; k--) f = k / 2 / (a + f); r = 1 - Math.exp(-a * a) / Math.sqrt(Math.PI) / (a + f); }
  return x < 0 ? -r : r;
}
export const Phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2));
export const phi = (z) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
export const ncdf = (x, mu, s) => Phi((x - mu) / s);
export const npdf = (x, mu, s) => phi((x - mu) / s) / s;
/** vertical bar chart on a frame-like box. data [[label,value,fill]]; returns svg (axes + bars + labels) */
import { C, t, f2 } from './_ib-aa-helpers.mjs';
/**
 * Bell curve panel: x pixel range x0..x0+w, baseline y0, height h (peak).  Axis runs mu-3.5s..mu+3.5s.
 * shades: [{a,b,fill}] closed regions under the curve; ticks: [{v,label}] labelled below the axis;
 * drops: values with a dashed vertical guide from axis to curve.  Returns {svg, X, Y}.
 */
export function bell({ x0, y0, w, h, mu, s, shades = [], ticks = [], drops = [], range = 3.5 }) {
  const a = mu - range * s, b = mu + range * s;
  const X = (v) => x0 + ((v - a) / (b - a)) * w, Y = (d) => y0 - (d / npdf(mu, mu, s)) * h;
  const pts = (lo, hi) => { let r = []; const n = 120; for (let i = 0; i <= n; i++) { const v = lo + ((hi - lo) * i) / n; r.push([X(v), Y(npdf(v, mu, s))]); } return r; };
  let o = '';
  for (const sh of shades) {
    const p = pts(sh.a, sh.b);
    o += `<path d="M${f2(X(sh.a))},${f2(y0)}${p.map((q) => `L${f2(q[0])},${f2(q[1])}`).join('')}L${f2(X(sh.b))},${f2(y0)}Z" fill="${sh.fill}" stroke="none"/>`;
  }
  const c = pts(a, b);
  o += `<path d="M${c.map((q) => f2(q[0]) + ',' + f2(q[1])).join('L')}" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>`;
  o += `<line x1="${f2(X(a) - 6)}" y1="${y0}" x2="${f2(X(b) + 6)}" y2="${y0}" stroke="${C.ink}" stroke-width="2.5"/>`;
  for (const v of drops) o += `<line x1="${f2(X(v))}" y1="${y0}" x2="${f2(X(v))}" y2="${f2(Y(npdf(v, mu, s)))}" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 6"/>`;
  for (const k of ticks) o += `<line x1="${f2(X(k.v))}" y1="${y0}" x2="${f2(X(k.v))}" y2="${y0 + 7}" stroke="${C.ink}" stroke-width="2"/>` + t(f2(X(k.v)), y0 + 28, k.label, { size: 16, anchor: 'middle', weight: k.bold ? 700 : 400 });
  return { svg: o, X, Y };
}
