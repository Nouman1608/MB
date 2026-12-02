// Shared drawing helpers for the AQA GCSE Business (8132) figure scripts (builds on the OxfordAQA business helpers).
import { C, svg, tx, rect, card, takeaway, takeH, mk, arrow, wrap, lines, LH, esc } from './oxfordaqa-igcse-business-helpers.mjs';
export * from './oxfordaqa-igcse-business-helpers.mjs';

// Table. cols: [{ w, head }], rows: array of arrays of strings. Returns { svg, h }.
export function table(x, y, cols, rows, { size = 15, hsize = 16, headFill = C.teal, firstBold = true, fills = [], edge = C.panelEdge, pad = 10, rowFill = C.panel } = {}) {
  let s = '';
  const hl = cols.map((c) => wrap(c.head, c.w - 20, hsize, true));
  const hh = Math.max(...hl.map((l) => l.length)) * LH(hsize) + 2 * pad;
  let cx = x;
  cols.forEach((c, i) => {
    s += rect(cx, y, c.w, hh, headFill, edge, 0, 2) + lines(cx + 10, y + pad + hsize * 0.85, hl[i], { size: hsize, weight: 700 });
    cx += c.w;
  });
  let cy = y + hh;
  rows.forEach((r, ri) => {
    const cl = r.map((c, i) => wrap(c, cols[i].w - 20, size, firstBold && i === 0));
    const rh = Math.max(...cl.map((l) => l.length)) * LH(size) + 2 * pad;
    cx = x;
    r.forEach((c, i) => {
      const f = (fills[ri] && (Array.isArray(fills[ri]) ? fills[ri][i] : fills[ri])) || rowFill;
      s += rect(cx, cy, cols[i].w, rh, f, edge, 0, 2) + lines(cx + 10, cy + pad + size * 0.85, cl[i], { size, weight: firstBold && i === 0 ? 700 : 400, fill: C.ink });
      cx += cols[i].w;
    });
    cy += rh;
  });
  return { svg: s, h: cy - y };
}

// Row of boxes joined by arrows. items: [title] or [title, body]. Returns svg; boxes share height h.
export function flow(x, y, w, h, items, gap = 36, o = {}) {
  let s = '';
  items.forEach((it, i) => {
    const [t, b] = Array.isArray(it) ? it : [it, ''];
    const bx = x + i * (w + gap);
    s += card(bx, y, w, h, t, b, { align: 'middle', ts: 17, bs: 15, ...o });
    if (i < items.length - 1) s += arrow(bx + w + 3, y + h / 2, bx + w + gap - 3, y + h / 2, { w: 3.5 });
  });
  return s;
}

// Finish a figure: add the takeaway strip at y and return the svg string.
export function finish(title, b, y, head, body) {
  b += takeaway(y, head, body);
  return svg(900, y + takeH(body) + 26, title, b);
}
export { badge } from './style.mjs';
