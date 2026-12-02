// Local helpers for the AQA A-level Business (7132) revision-notes figure scripts.
import { C, svg, t, arrow, note, rect, line, dot, dash, wrap, box, row, steps, fin, axes } from './_ibdp-business-helpers.mjs';

export { C, svg, t, arrow, note, rect, line, dot, dash, wrap, box, row, steps, fin, axes };
export const W = 900;

// Table with auto row heights. cols: [{w, align?, bold?}], rows: array of arrays; first row is the header when head=true.
// cell may be a string or {s, fill, bold, fillText}. Returns {svg, h}.
export function table(x, y, cols, rows, { head = true, size = 16, pad = 9, headFill = C.tealDark, zebra = true } = {}) {
  const out = [];
  let cy = y;
  const cw = (i) => cols[i].w;
  rows.forEach((r, ri) => {
    const isHead = head && ri === 0;
    const cells = r.map((c, i) => {
      const o = typeof c === 'object' ? c : { s: c };
      const n = Math.max(4, Math.floor((cw(i) - 20) / (size * (isHead || o.bold || cols[i].bold ? 0.6 : 0.55))));
      return { ...o, lines: wrap(String(o.s), n) };
    });
    const nl = Math.max(...cells.map((c) => c.lines.length));
    const lh = size + 5;
    const h = nl * lh + pad * 2;
    let cx = x;
    cells.forEach((c, i) => {
      const fill = isHead ? headFill : c.fill || (zebra && ri % 2 === 0 ? '#eef3f2' : '#ffffff');
      out.push(`<rect x="${cx}" y="${cy}" width="${cw(i)}" height="${h}" fill="${fill}" stroke="${C.panelEdge}" stroke-width="2"/>`);
      const al = cols[i].align || 'start';
      const tx = al === 'middle' ? cx + cw(i) / 2 : al === 'end' ? cx + cw(i) - 10 : cx + 10;
      c.lines.forEach((l, li) => out.push(t(tx, cy + pad + size + li * lh - 2, l, {
        size, anchor: al, weight: isHead || c.bold || cols[i].bold ? 700 : 400, fill: isHead ? '#ffffff' : c.color || C.ink,
      })));
      cx += cw(i);
    });
    cy += h;
  });
  return { svg: out.join(''), h: cy - y };
}

// Rounded pill / label centred on (cx, cy)
export const pill = (cx, cy, w, h, s, { fill = C.tealLight, edge = C.tealDark, size = 16, bold = true, color = C.ink } = {}) =>
  rect(cx - w / 2, cy - h / 2, w, h, fill, edge, 2.5, h / 2) + t(cx, cy + size * 0.35, s, { size, weight: bold ? 700 : 400, anchor: 'middle', fill: color });

// 2 x 2 matrix. cols/rows: heading strings; cells: [[{title, body, tone}, ...], ...]. Returns {svg, h}.
export function matrix2(y, cols, rows, cells, { ch = 150, cw = 340, labelW = 120, x0 = 40 } = {}) {
  const o = [];
  const cx = x0 + labelW + 10;
  cols.forEach((c, i) => o.push(t(cx + i * (cw + 10) + cw / 2, y + 22, c, { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark })));
  rows.forEach((r, j) => {
    const yy = y + 40 + j * (ch + 10);
    wrap(r, 12).forEach((l, k, arr) => o.push(t(x0 + labelW / 2, yy + ch / 2 + 6 + (k - (arr.length - 1) / 2) * 22, l, { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark })));
    cells[j].forEach((cell, i) => o.push(box(cx + i * (cw + 10), yy, cw, { ...cell, h: ch }).svg));
  });
  return { svg: o.join(''), h: 40 + 2 * ch + 10 };
}
