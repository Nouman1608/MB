// Shared layout helpers for the Cambridge IGCSE Commerce 0715 figures (text wrapping, card grids, tables).
import { C, svg, panel, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const W = 900;
export function wrap(s, size, maxW) {
  const per = Math.max(4, Math.floor(maxW / (size * 0.6)));
  const words = String(s).split(' '); const out = []; let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > per) { if (cur) out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim();
  }
  if (cur) out.push(cur);
  return out;
}
const PAL = [[C.tealLight, C.tealDark], [C.cream, C.olive], ['#dfe9f6', C.blue], ['#f3d9c8', C.rust]];

// items: {head, lines:[ [text, color?] | text ]}; draws equal-height cards per row.
export function gridCards(o, items, { x0 = 50, y0 = 110, cols = 2, gap = 20, size = 17, W: w = W } = {}) {
  const cw = (w - 2 * x0 - gap * (cols - 1)) / cols;
  const lay = items.map((it) => {
    const lines = it.lines.flatMap((l) => { const [txt, col] = Array.isArray(l) ? l : [l, C.ink]; return wrap(txt, size, cw - 40).map((s, i) => [s, col, i === 0 && it.bullets !== false]); });
    return { it, lines };
  });
  let y = y0;
  for (let r = 0; r < Math.ceil(items.length / cols); r++) {
    const row = lay.slice(r * cols, r * cols + cols);
    const h = 56 + Math.max(...row.map((c) => c.lines.length)) * (size * 1.4) + 14;
    row.forEach((c, i) => {
      const k = r * cols + i; const [fill, edge] = c.it.pal || PAL[k % 4]; const x = x0 + i * (cw + gap);
      o.push(rect(x, y, cw, h, fill, edge, 3, 14));
      o.push(t(x + 20, y + 36, c.it.head, { size: 21, weight: 700, fill: edge }));
      c.lines.forEach(([s, col], j) => o.push(t(x + 20, y + 68 + j * size * 1.4, s, { size, fill: col })));
    });
    y += h + gap;
  }
  return y - gap;
}

// Table drawn as rows. cols: [{w, head}], rows: arrays of strings (first column bold, coloured).
export function tableRows(o, headers, widths, rows, { x0 = 50, y0 = 110, size = 17, edge = C.tealDark, fill = C.tealLight } = {}) {
  const tw = widths.reduce((a, b) => a + b, 0);
  o.push(rect(x0, y0, tw, 40, edge, edge, 2, 8));
  let cx = x0;
  headers.forEach((h, i) => { o.push(t(cx + 14, y0 + 27, h, { size: 17, weight: 700, fill: '#ffffff' })); cx += widths[i]; });
  let y = y0 + 46;
  rows.forEach((r, k) => {
    const cells = r.map((c, i) => wrap(c, size, widths[i] - 28));
    const h = Math.max(...cells.map((c) => c.length)) * size * 1.4 + 20;
    o.push(rect(x0, y, tw, h, k % 2 ? '#ffffff' : fill, C.panelEdge, 2, 8));
    let x = x0;
    cells.forEach((ls, i) => { ls.forEach((s, j) => o.push(t(x + 14, y + 28 + j * size * 1.4, s, { size, weight: i === 0 ? 700 : 400, fill: i === 0 ? edge : C.ink }))); x += widths[i]; });
    y += h + 6;
  });
  return y;
}
export function finish(o, y, title, lines) {
  const n = note(50, y + 24, W - 100, lines.flatMap((l, i) => (Array.isArray(l) ? [l] : wrap(l, 17, W - 140).map((s) => (i === 0 ? s : s)))));
  o.push(n.svg);
  return svg(W, Math.ceil(y + 24 + n.height + 40), title, o.join('\n'));
}
export { C, svg, panel, t, rect, note };
