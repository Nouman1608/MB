// Shared helpers for the AQA GCSE Chemistry (8462) revision-notes figures.
export * from './_oaqa-igcse-chem-9202-helpers.mjs';
import { C, t, tc, rect, arrow, wrap, circ, finish as baseFinish } from './_oaqa-igcse-chem-9202-helpers.mjs';

// Make subscripts, superscripts and charges legible: Unicode sub/superscript runs become larger tspans.
const SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ᵣ': 'r', 'ₙ': 'n' };
const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '−' };
export function legible(svgText) {
  const sub = new RegExp(`[${Object.keys(SUB).join('')}]+`, 'g');
  const sup = new RegExp(`[${Object.keys(SUP).join('')}]+`, 'g');
  return svgText
    .replace(sub, (m) => `<tspan font-size="75%" baseline-shift="-22%">${[...m].map((c) => SUB[c]).join('')}</tspan>`)
    .replace(sup, (m) => `<tspan font-size="75%" baseline-shift="45%">${[...m].map((c) => SUP[c]).join('')}</tspan>`);
}
export const finish = (o, y, title, lines) => legible(baseFinish(o, y, title, lines));

export const HT = 'Higher tier only';
// Vertical numbered steps joined by down arrows.
// rows: [{ head, work: [lines], pal }]; returns y after the last row.
export function steps(o, rows, { x = 50, y = 110, w = 800, rh = 78, gap = 28, hw = 330, size = 17 } = {}) {
  rows.forEach((r, i) => {
    const yy = y + i * (rh + gap);
    const [fill, edge] = r.pal || [C.tealLight, C.tealDark];
    o.push(rect(x, yy, w, rh, fill, edge, 3, 14));
    o.push(circ(x + 36, yy + rh / 2, 20, C.mustard, C.ink, 2.5));
    o.push(tc(x + 36, yy + rh / 2 + 7, String(i + 1), { size: 20, weight: 700 }));
    const hl = wrap(r.head, size, hw - 20);
    const hy = yy + rh / 2 - ((hl.length - 1) * size * 1.3) / 2 + size * 0.35;
    hl.forEach((s, k) => o.push(t(x + 72, hy + k * size * 1.3, s, { size, weight: 700, fill: edge })));
    const wl = r.work;
    const wy = yy + rh / 2 - ((wl.length - 1) * size * 1.3) / 2 + size * 0.35;
    wl.forEach((s, k) => o.push(t(x + hw + 90, wy + k * size * 1.3, s, { size })));
    if (i < rows.length - 1) o.push(arrow(x + 36, yy + rh + 3, x + 36, yy + rh + gap - 3, { w: 3.5 }));
  });
  return y + rows.length * (rh + gap) - gap;
}
