// Helpers for the IB AA section 3 (geometry and trigonometry) figures.
import { C, t, halo, f2 } from './_ib-aa-helpers.mjs';
export const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
/** label for (num/den) * pi */
export function piStr(num, den = 1) {
  if (num === 0) return '0';
  const g = gcd(num, den); num /= g; den /= g;
  const sign = num < 0 ? '−' : ''; const n = Math.abs(num);
  const top = n === 1 ? 'π' : n + 'π';
  return sign + top + (den === 1 ? '' : '/' + den);
}
/** custom tick labels on the frame edge: items [[value, text]] */
export const xlabs = (g, items, size = 15) => items.map(([v, s]) => t(f2(g.X(v)), g.box.yb + 22, s, { size, anchor: 'middle' })).join('');
export const ylabs = (g, items, size = 15) => items.map(([v, s]) => t(f2(g.box.x0 - 10), f2(g.Y(v) + 5), s, { size, anchor: 'end' })).join('');
export const mark = (x1, y1, x2, y2, col = C.ink, w = 2) => `<line x1="${f2(x1)}" y1="${f2(y1)}" x2="${f2(x2)}" y2="${f2(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
