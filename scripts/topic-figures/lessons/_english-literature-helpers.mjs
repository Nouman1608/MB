// Shared layouts for the English literature revision figures (essay method, structure, comparisons).
// All figures are 900 wide; heights are computed from the wrapped text.
import { C, svg, panel, t, arrow, badge } from '../style.mjs';

export { C, svg, panel, t, arrow, badge };

const W = 900, M = 30, IW = W - 2 * M;
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Rough Inter glyph widths (fraction of font size), so wrapping is conservative on narrow fallbacks too.
const glyph = (ch) => ('ijlI.,:;\'!|’‘'.includes(ch) ? 0.29 : 'frt()[]"“”- /'.includes(ch) ? 0.39 : 'mwMW'.includes(ch) ? 0.87 : ch >= 'A' && ch <= 'Z' ? 0.69 : 0.57);
export const width = (s, size, bold) => [...String(s)].reduce((a, c) => a + glyph(c), 0) * size * (bold ? 1.06 : 1);
export function wrap(s, max, size, bold = false) {
  const lines = [''];
  for (const w of String(s).split(/\s+/)) {
    const cur = lines[lines.length - 1];
    if (cur && width(`${cur} ${w}`, size, bold) > max) lines.push(w);
    else lines[lines.length - 1] = cur ? `${cur} ${w}` : w;
  }
  return lines;
}
const lhOf = (size) => Math.round(size * 1.32);

// Wrapped paragraph whose TOP is y. Returns {svg, h}.
export function para(x, y, w, s, { size = 19, weight = 400, fill = C.ink, anchor = 'start', italic = false } = {}) {
  const lines = wrap(s, w, size, weight >= 600), lh = lhOf(size);
  const tx = anchor === 'middle' ? x + w / 2 : x;
  return { svg: lines.map((l, i) => t(tx, y + i * lh + Math.round(size * 0.98), esc(l), { size, weight, fill, anchor, italic })).join(''), h: lines.length * lh };
}

// A cell body: string, or array of strings / {k, v} (small capital label above the text).
export function body(x, y, w, content, { size = 19, anchor = 'start', fill = C.ink, weight = 400 } = {}) {
  let s = '', h = 0;
  [].concat(content).forEach((item, i) => {
    if (i) h += 12;
    if (typeof item === 'object') {
      const k = para(x, y + h, w, item.k.toUpperCase(), { size: 15, weight: 700, fill: C.tealDark, anchor });
      s += k.svg; h += k.h + 3;
      item = item.v;
    }
    const p = para(x, y + h, w, item, { size, anchor, fill, weight });
    s += p.svg; h += p.h;
  });
  return { svg: s, h };
}

export const box = (x, y, w, h, fill = C.panel, edge = C.panelEdge, sw = 2.5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${edge}" stroke-width="${sw}"/>`;

// Cream note strip, full width, top at y.
export function strip(y, text, { head = '', size = 19, x = M, w = IW } = {}) {
  const h1 = head ? para(x + 20, y + 16, w - 40, head, { size: 20, weight: 700, anchor: 'middle' }) : { svg: '', h: 0 };
  const b = para(x + 20, y + 16 + h1.h + (head ? 4 : 0), w - 40, text, { size, anchor: 'middle' });
  const h = 32 + h1.h + (head ? 4 : 0) + b.h;
  return { svg: box(x, y, w, h, C.cream, C.olive) + h1.svg + b.svg, h };
}

export function finish(title, s, y, sub) {
  return svg(W, Math.round(y + 26), esc(title), s, sub && esc(sub));
}
export const top = (sub) => (sub ? 118 : 90);

// One row of cards with coloured headers; equal heights. Returns {svg, h}.
export function cardRow(y, cards, { x = M, w = IW, gap = 16, size = 19, headSize = 21 } = {}) {
  const n = cards.length, cw = (w - gap * (n - 1)) / n;
  const heads = cards.map((c) => para(0, 0, cw - 24, c.head, { size: headSize, weight: 700 }).h);
  const hh = Math.max(...heads) + 22;
  const bh = Math.max(...cards.map((c) => body(0, 0, cw - 32, c.body, { size }).h));
  const h = hh + bh + 32;
  let s = '';
  cards.forEach((c, i) => {
    const cx = x + i * (cw + gap);
    s += box(cx, y, cw, h);
    s += `<path d="M${cx + 1},${y + hh} V${y + 12} Q${cx + 1},${y + 1} ${cx + 12},${y + 1} H${cx + cw - 12} Q${cx + cw - 1},${y + 1} ${cx + cw - 1},${y + 12} V${y + hh} Z" fill="${c.fill || C.teal}"/>`;
    s += para(cx + 12, y + (hh - heads[i]) / 2, cw - 24, c.head, { size: headSize, weight: 700, anchor: 'middle' }).svg;
    s += body(cx + 16, y + hh + 15, cw - 32, c.body, { size }).svg;
  });
  return { svg: s, h };
}

// Grid of cards.
export function cardsFig(title, { sub, cards, ncol = 2, size = 19, foot, footHead }) {
  let y = top(sub), s = '';
  for (let r = 0; r < cards.length; r += ncol) {
    const row = cards.slice(r, r + ncol);
    const cw = (IW - 16 * (ncol - 1)) / ncol;
    const res = cardRow(y, row, { size, w: cw * row.length + 16 * (row.length - 1), x: M + (IW - (cw * row.length + 16 * (row.length - 1))) / 2 });
    s += res.svg; y += res.h + 16;
  }
  y -= 16;
  if (foot) { const f = strip(y + 18, foot, { head: footHead }); s += f.svg; y += 18 + f.h; }
  return finish(title, s, y, sub);
}

// Comparison table. head: column titles; widths: pixel widths (sum + 8px gaps = 840).
// rows: arrays of cell contents; the first cell is the row label.
export function table(y0, { head, widths, rows, size = 18, fills = [] }) {
  const gap = 8;
  let y = y0, s = '';
  const xs = widths.map((_, i) => M + widths.slice(0, i).reduce((a, b) => a + b + gap, 0));
  const hh = Math.max(...head.map((h, i) => para(0, 0, widths[i] - 20, h, { size: 19, weight: 700 }).h)) + 20;
  head.forEach((h, i) => {
    const ph = para(0, 0, widths[i] - 20, h, { size: 19, weight: 700 }).h;
    s += box(xs[i], y, widths[i], hh, C.teal, C.tealDark, 2) + para(xs[i] + 10, y + (hh - ph) / 2, widths[i] - 20, h, { size: 19, weight: 700, anchor: 'middle' }).svg;
  });
  y += hh + gap;
  rows.forEach((row, r) => {
    const hs = row.map((c, i) => body(0, 0, widths[i] - 24, c, { size: i ? size : 19, weight: i ? 400 : 700 }).h);
    const rh = Math.max(...hs) + 26;
    row.forEach((c, i) => {
      const fill = i ? C.panel : (fills[r] || C.tealLight);
      s += box(xs[i], y, widths[i], rh, fill, C.panelEdge, 2) + body(xs[i] + 12, y + (rh - hs[i]) / 2, widths[i] - 24, c, { size: i ? size : 19, weight: i ? 400 : 700 }).svg;
    });
    y += rh + gap;
  });
  return { svg: s, h: y - gap - y0 };
}
export function tableFig(title, { sub, foot, footHead, ...spec }) {
  let y = top(sub);
  const tb = table(y, spec);
  let s = tb.svg; y += tb.h;
  if (foot) { const f = strip(y + 18, foot, { head: footHead }); s += f.svg; y += 18 + f.h; }
  return finish(title, s, y, sub);
}

// Vertical numbered steps joined by arrows. steps: {head, body}. Returns {svg, h}.
export function steps(y0, list, { size = 19, x = M, w = IW, gap = 36, numbered = true, arrows = true } = {}) {
  let y = y0, s = '';
  list.forEach((st, i) => {
    const tx = x + (numbered ? 76 : 22), tw = w - (tx - x) - 20;
    const h1 = para(0, 0, tw, st.head, { size: 21, weight: 700 }).h;
    const b = st.body ? body(0, 0, tw, st.body, { size }).h + 4 : 0;
    const h = Math.max(h1 + b + 28, 66);
    s += box(x, y, w, h, st.fill || C.panel, st.edge || C.panelEdge);
    if (numbered) s += badge(x + 39, y + h / 2, 20, String(i + 1), C.cream);
    const ty = y + (h - h1 - b) / 2;
    s += para(tx, ty, tw, st.head, { size: 21, weight: 700 }).svg;
    if (st.body) s += body(tx, ty + h1 + 4, tw, st.body, { size }).svg;
    y += h;
    if (i < list.length - 1) {
      if (arrows) { s += arrow(x + w / 2, y + 3, x + w / 2, y + gap - 5); y += gap; }
      else y += 12;
    }
  });
  return { svg: s, h: y - y0 };
}

// Horizontal chain of boxes with arrows. items: string or {head, body}. Returns {svg, h}.
export function chain(y, items, { x = M, w = IW, ag = 34, size = 18, headSize = 20, fills = [] } = {}) {
  const n = items.length, cw = (w - ag * (n - 1)) / n;
  const norm = items.map((it) => (typeof it === 'string' ? { head: it } : it));
  const hs = norm.map((it) => para(0, 0, cw - 18, it.head, { size: headSize, weight: 700 }).h + (it.body ? 6 + para(0, 0, cw - 18, it.body, { size }).h : 0));
  const h = Math.max(...hs) + 30;
  let s = '';
  norm.forEach((it, i) => {
    const cx = x + i * (cw + ag);
    s += box(cx, y, cw, h, fills[i] || C.panel, C.ink);
    let ty = y + (h - hs[i]) / 2;
    const p = para(cx + 9, ty, cw - 18, it.head, { size: headSize, weight: 700, anchor: 'middle' });
    s += p.svg; ty += p.h + 6;
    if (it.body) s += para(cx + 9, ty, cw - 18, it.body, { size, anchor: 'middle' }).svg;
    if (i < n - 1) s += arrow(cx + cw + 3, y + h / 2, cx + cw + ag - 3, y + h / 2);
  });
  return { svg: s, h };
}

export const heading = (y, s, { size = 20 } = {}) => t(W / 2, y + 18, esc(s), { size, weight: 700, anchor: 'middle', fill: C.tealDark });
