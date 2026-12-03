// Shared helpers for the OCR GCSE Economics (J205) figures: table-style grids, step flows and a supply-and-demand base.
import { C, svg, t } from './style.mjs';
import { axes, dash, line, dot, rect } from './shapes.mjs';
import { card, arrow, wrap, W } from './aqa-gcse-economics-helpers.mjs';

export { C, svg, t, axes, dash, line, dot, rect, card, arrow, wrap, W };

// A table drawn as coloured cells. cols: [{ head, w, fill, edge }], rows: array of arrays of strings (first column bold).
export function grid(title, cols, rows, { subtitle, size = 16, top = 100, x = 20, rowPad = 14, headFill } = {}) {
  const o = [];
  const lh = size * 1.32;
  let cx = x;
  const xs = cols.map((c) => { const v = cx; cx += c.w + 8; return v; });
  const headSize = 18;
  const headLines = cols.map((c) => wrap(c.head || '', headSize, c.w - 24, 0.6));
  const headH = Math.max(...headLines.map((l) => l.length)) * headSize * 1.25 + 22;
  cols.forEach((c, i) => {
    o.push(rect(xs[i], top, c.w, headH, c.fill || C.tealLight, c.edge || C.tealDark, 3, 12));
    headLines[i].forEach((l, k) => o.push(t(xs[i] + c.w / 2, top + 28 + k * headSize * 1.25, l, { size: headSize, weight: 700, anchor: 'middle' })));
  });
  let y = top + headH + 8;
  rows.forEach((r) => {
    const cells = r.map((s, i) => wrap(s, size, cols[i].w - 24, i === 0 ? 0.58 : 0.52));
    const h = Math.max(...cells.map((l) => l.length)) * lh + rowPad * 2 - 4;
    cells.forEach((lines, i) => {
      o.push(rect(xs[i], y, cols[i].w, h, i === 0 ? '#ffffff' : (cols[i].body || '#ffffff'), C.panelEdge, 2.5, 10));
      lines.forEach((l, k) => o.push(t(xs[i] + 12, y + rowPad + size * 0.8 + k * lh, l, { size, weight: i === 0 ? 700 : 400 })));
    });
    y += h + 8;
  });
  return { body: o.join('\n'), bottom: y, svg: (extra = '', footH = 20) => svg(W, Math.ceil(y + footH), title, o.join('\n') + extra, subtitle) };
}

// Horizontal-or-vertical chain of cards with arrows between. steps: [{title, body[], fill, edge}]
export function flowDown(title, steps, { w = 640, x = 130, top = 100, gap = 34, tsize = 19, bsize = 16, subtitle } = {}) {
  const o = [];
  let y = top;
  steps.forEach((s, i) => {
    const c = card(x, y, w, { title: s.title, body: s.body || [], fill: s.fill || C.tealLight, edge: s.edge || C.tealDark, tsize, bsize, h: s.h });
    o.push(c.svg);
    y += c.h;
    if (i < steps.length - 1) { o.push(arrow(x + w / 2, y + 4, x + w / 2, y + gap - 4, { w: 4 })); y += gap; }
  });
  return svg(W, Math.ceil(y + 24), title, o.join('\n'), subtitle);
}

// Straight-line supply and demand base. Returns helpers in the 0..1 plot space.
export const plot = { x0: 110, y0: 440, w: 460, h: 340 };
export const px = (u) => plot.x0 + u * plot.w;
export const py = (v) => plot.y0 - v * plot.h;
