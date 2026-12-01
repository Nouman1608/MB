// Shared helpers for the OxfordAQA IGCSE Chemistry (9202) revision-notes figures.
export * from './_edexcel-igcse-chem-helpers.mjs';
import { C, t, circ, eDot, rect, arrow, svg, W, wrap, note } from './_edexcel-igcse-chem-helpers.mjs';

// Bohr-style shell diagram: counts = electrons per shell, drawn as dots on rings.
export function shells(o, cx, cy, counts, { r0 = 36, step = 32, nucleus = '', nr = 22, outer = C.ink, nsize = 17 } = {}) {
  counts.forEach((n, i) => {
    const r = r0 + i * step;
    o.push(circ(cx, cy, r, 'none', C.tealDark, 2.5));
  });
  o.push(circ(cx, cy, nr, C.mustard, C.ink, 2.5));
  if (nucleus) o.push(t(cx, cy + nsize * 0.36, nucleus, { size: nsize, weight: 700, anchor: 'middle' }));
  counts.forEach((n, i) => {
    const r = r0 + i * step;
    for (let k = 0; k < n; k++) {
      const a = ((-90 + (360 / n) * k + (i % 2 ? 180 / n : 0)) * Math.PI) / 180;
      o.push(eDot(Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a)), i === counts.length - 1 ? outer : C.ink));
    }
  });
}

// Centred text helper
export const tc = (x, y, s, o = {}) => t(x, y, s, { anchor: 'middle', ...o });

// Block of left-aligned wrapped lines; returns y after.
export function lines(o, x, y, arr, maxW, { size = 16, lh = 1.4, fill = C.ink } = {}) {
  for (const s of arr) {
    const [txt, opt = {}] = Array.isArray(s) ? s : [s];
    for (const l of wrap(txt, opt.size || size, maxW)) { o.push(t(x, y, l, { size, fill, ...opt })); y += (opt.size || size) * lh; }
  }
  return y;
}
export { arrow, rect, svg, W, wrap, note, eDot, circ };
// Titled card with fill/edge colours.
export function card(o, x, y, w, h, head, fill = C.tealLight, edge = C.tealDark) {
  o.push(rect(x, y, w, h, fill, edge, 3, 14));
  if (head) o.push(t(x + 18, y + 34, head, { size: 20, weight: 700, fill: edge }));
}
export const vline = (x, y1, y2, col = C.ink, w = 3) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
