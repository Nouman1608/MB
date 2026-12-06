// Extra helpers for the IB AA section 1.9-1.16 figures (chunk c1).
import { C, f2 } from './_ib-aa-helpers.mjs';
export * from './_ib-aa-helpers.mjs';
/** curve y=f(x) in pixels that breaks the path wherever |y| > lim (vertical asymptotes) */
export function segCurve(f, a, b, X, Y, col, { step = 0.01, w = 4, lim = 20, dashed = '' } = {}) {
  let d = '', pen = false;
  for (let x = a; x <= b + 1e-9; x += step) {
    const y = f(x);
    if (!Number.isFinite(y) || Math.abs(y) > lim) { pen = false; continue; }
    d += (pen ? 'L' : 'M') + f2(X(x)) + ',' + f2(Y(y)); pen = true;
  }
  return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${dashed ? ` stroke-dasharray="${dashed}"` : ''}/>`;
}
/** line sample for a key: coloured stroke then text */
export const keyLine = (x, y, col, w = 4, dashed = '') => `<line x1="${x}" y1="${y}" x2="${x + 34}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dashed ? ` stroke-dasharray="${dashed}"` : ''}/>`;
export const nCr = (n, r) => { let v = 1; for (let i = 1; i <= r; i++) v = (v * (n - r + i)) / i; return Math.round(v); };
