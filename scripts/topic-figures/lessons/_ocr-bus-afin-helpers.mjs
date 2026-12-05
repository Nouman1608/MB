// Local helpers for the OCR A Level Business (H431) figure scripts (accounting-and-finance ... conflicts group).
import { C, svg, t, arrow, note, rect, line, dot, dash, wrap, box, row, steps, fin, axes, table, pill, matrix2 } from './_aqa-a-business-helpers.mjs';

export { C, svg, t, arrow, note, rect, line, dot, dash, wrap, box, row, steps, fin, axes, table, pill, matrix2 };

export const GBP = (n) => (n < 0 ? '−' : '') + '£' + Math.abs(n).toLocaleString('en-GB');
export const GBPS = (n) => (n < 0 ? '−' : '+') + '£' + Math.abs(n).toLocaleString('en-GB');
export const BAD = '#f3d9c8';
export const GOOD = C.tealLight;
export const MID = C.cream;

// Waterfall of totals and floating steps.
// steps: [{ label, v, kind: 'total' | 'delta' }]; yz = pixel y of value 0; scale = pixels per unit.
export function waterfall({ x0, yz, scale, colW = 110, gap = 40, steps: st, ticks = [], labelY, size = 16, valSize = 18 }) {
  const o = [];
  let run = 0;
  const xr = x0 + st.length * (colW + gap) - gap;
  const top = yz - Math.max(...ticks) * scale;
  o.push(line(x0 - 24, yz, xr + 16, yz, C.ink, 2.5));
  o.push(line(x0 - 24, top - 10, x0 - 24, yz, C.ink, 2.5));
  ticks.forEach((tk) => {
    const y = yz - tk * scale;
    o.push(line(x0 - 32, y, x0 - 24, y, C.ink, 2));
    o.push(t(x0 - 38, y + 5, tk.toLocaleString('en-GB'), { size: 14, anchor: 'end', fill: C.muted }));
  });
  st.forEach((s, i) => {
    const x = x0 + i * (colW + gap);
    let from, to;
    if (s.kind === 'total') { from = 0; to = s.v; run = s.v; } else { from = run; to = run + s.v; run = to; }
    const lo = Math.min(from, to), hi = Math.max(from, to);
    const fill = s.kind === 'total' ? C.tealDark : s.v >= 0 ? C.teal : BAD;
    const edge = s.kind === 'total' ? C.tealDark : s.v >= 0 ? C.tealDark : C.rust;
    const y = yz - hi * scale, h = Math.max(3, (hi - lo) * scale);
    o.push(rect(x, y, colW, h, fill, edge, 2.5, 4));
    const val = s.kind === 'total' ? GBP(s.v) : GBPS(s.v);
    o.push(t(x + colW / 2, y - 9, val, { size: valSize, weight: 700, anchor: 'middle', fill: s.kind === 'total' || s.v >= 0 ? C.tealDark : C.rust }));
    const n = Math.floor(colW * 1.15 / (size * 0.52));
    wrap(s.label, n).forEach((l, k) => o.push(t(x + colW / 2, labelY + k * (size + 4), l, { size, anchor: 'middle', weight: s.kind === 'total' ? 700 : 400 })));
    if (i < st.length - 1) o.push(`<line x1="${x + colW}" y1="${yz - run * scale}" x2="${x + colW + gap}" y2="${yz - run * scale}" stroke="${C.muted}" stroke-width="1.5" stroke-dasharray="4 4"/>`);
  });
  return o.join('');
}
