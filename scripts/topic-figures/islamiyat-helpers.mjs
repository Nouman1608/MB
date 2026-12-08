// Shared text-only layouts for the Islamiyat revision-notes figures.
// Tables, sequences, card grids and branch diagrams only: no depiction of any person or being.
import { C, svg, panel, t } from './style.mjs';

export { C, svg, panel, t };

const W = 900, X = 30, IW = 840;
export const esc = (s) => String(s).replace(/&(?!amp;|lt;|gt;|#)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function wrap(s, px, size = 19, bold = false) {
  const max = Math.floor(px / (size * (bold ? 0.58 : 0.525)));
  const out = [];
  let cur = '';
  for (const w of String(s).split(/\s+/)) {
    if (cur && (cur + ' ' + w).length > max) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
  }
  out.push(cur);
  return out;
}

const lhOf = (size) => Math.round(size * 1.34);

// Text block: top is the top edge of the block. Returns { svg, h }.
export function block(x, top, w, s, { size = 19, bold = false, fill = C.ink, anchor = 'start', italic = false } = {}) {
  const lh = lhOf(size);
  const lines = wrap(s, w, size, bold);
  return {
    svg: lines.map((l, i) => t(x, top + size * 0.98 + i * lh, esc(l), { size, weight: bold ? 700 : 400, fill, anchor, italic })).join(''),
    h: lines.length * lh,
  };
}

// Several paragraphs stacked. items: string | [string, opts]
export function stack(x, top, w, items, base = {}, gap = 5) {
  let y = top, s = '';
  items.forEach((it, i) => {
    const [txt, o = {}] = Array.isArray(it) ? it : [it];
    const b = block(x, y, w, txt, { ...base, ...o });
    s += b.svg;
    y += b.h + (i < items.length - 1 ? gap : 0);
  });
  return { svg: s, h: y - top };
}

const box = (x, y, w, h, fill, edge = C.panelEdge, sw = 2.5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${edge}" stroke-width="${sw}"/>`;
const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`;
const ln = (x1, y1, x2, y2, col = C.tealDark, w = 3) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;

const asList = (v) => (Array.isArray(v) ? v : [v]);

// Footer strip(s) in cream.
function noteStrip(y, note) {
  const s = stack(X + 22, y + 16, IW - 44, asList(note), { size: 19 }, 8);
  const h = s.h + 32;
  return { svg: box(X, y, IW, h, C.cream, C.olive, 2) + s.svg, h };
}

function finish(title, sub, body, y, note) {
  let s = body;
  if (note) { const n = noteStrip(y + 6, note); s += n.svg; y += 6 + n.h + 12; }
  const H = Math.ceil(y + 18);
  return svg(W, H, esc(title), s, sub ? esc(sub) : undefined);
}
const startY = (sub) => (sub ? 118 : 90);

// ---- Table ----
// head: column headings; widths: relative; rows: arrays of cells (string or array of strings)
export function table(title, { sub, head, widths, rows, note, size = 19 }) {
  const gap = 6, total = widths.reduce((a, b) => a + b, 0), usable = IW - gap * (widths.length - 1);
  const ws = widths.map((w) => Math.floor((usable * w) / total));
  const xs = ws.map((_, i) => X + ws.slice(0, i).reduce((a, b) => a + b, 0) + gap * i);
  let y = startY(sub), s = '';
  if (head) {
    const hs = head.map((h, i) => block(0, 0, ws[i] - 20, h, { size: 19, bold: true }));
    const hh = Math.max(...hs.map((b) => b.h)) + 20;
    head.forEach((h, i) => {
      s += box(xs[i], y, ws[i], hh, C.teal, C.tealDark, 2);
      s += block(xs[i] + ws[i] / 2, y + (hh - hs[i].h) / 2, ws[i] - 20, h, { size: 19, bold: true, anchor: 'middle' }).svg;
    });
    y += hh + gap;
  }
  for (const r of rows) {
    const ms = r.map((c, i) => stack(0, 0, ws[i] - 22, asList(c), { size: i === 0 ? 19 : size, bold: i === 0 }));
    const rh = Math.max(...ms.map((m) => m.h)) + 22;
    r.forEach((c, i) => {
      s += box(xs[i], y, ws[i], rh, i === 0 ? C.tealLight : C.panel, C.panelEdge);
      s += stack(xs[i] + 12, y + (rh - ms[i].h) / 2, ws[i] - 22, asList(c), { size: i === 0 ? 19 : size, bold: i === 0 }).svg;
    });
    y += rh + gap;
  }
  return finish(title, sub, s, y + 4, note);
}

// ---- Sequence (top to bottom) ----
// items: { tag?, head, text? }. arrows: draw arrows between rows (only for real sequences).
export function sequence(title, { sub, items, note, arrows = true, tagW = 0, numbered = false, after }) {
  let y = startY(sub), s = '';
  const tw = numbered ? 62 : tagW;
  const cx = X + (tw ? tw + 8 : 0), cw = IW - (tw ? tw + 8 : 0);
  items.forEach((it, i) => {
    const parts = [];
    if (it.head) parts.push([it.head, { bold: true, size: 21 }]);
    if (it.text) asList(it.text).forEach((x) => parts.push([x, { size: 19 }]));
    const m = stack(0, 0, cw - 36, parts, {}, 4);
    const tg = it.tag ? stack(0, 0, tw - 16, [[it.tag, { bold: true, size: 19 }]]) : { h: 0 };
    const h = Math.max(m.h, tg.h) + 24;
    if (tw) {
      s += box(X, y, tw, h, C.cream, C.olive, 2);
      const label = numbered ? String(i + 1) : it.tag;
      if (label) {
        const l = block(0, 0, tw - 16, label, { size: numbered ? 24 : 19, bold: true });
        s += block(X + tw / 2, y + (h - l.h) / 2, tw - 16, label, { size: numbered ? 24 : 19, bold: true, anchor: 'middle' }).svg;
      }
    }
    s += box(cx, y, cw, h, C.panel, C.panelEdge) + stack(cx + 18, y + (h - m.h) / 2, cw - 36, parts, {}, 4).svg;
    y += h;
    if (i < items.length - 1) {
      if (arrows) { s += arr(cx + cw / 2, y + 3, cx + cw / 2, y + 27); y += 32; } else y += 8;
    }
  });
  y += 10;
  if (after) { const r = after(y); s += r.svg; y += r.h; }
  return finish(title, sub, s, y, note);
}

// ---- Card grid ----
// items: { head, lines: [..] }
export function cards(title, { sub, items, cols = 2, note, size = 19 }) {
  const gap = 12, cw = Math.floor((IW - gap * (cols - 1)) / cols);
  let y = startY(sub), s = '';
  for (let r = 0; r < items.length; r += cols) {
    const row = items.slice(r, r + cols);
    const heads = row.map((it) => block(0, 0, cw - 26, it.head, { size: 21, bold: true }));
    const hh = Math.max(...heads.map((b) => b.h)) + 20;
    const bodies = row.map((it) => stack(0, 0, cw - 30, it.lines, { size }, 7));
    const h = hh + Math.max(...bodies.map((b) => b.h)) + 24;
    row.forEach((it, i) => {
      // a lone last card is centred
      const x = row.length < cols ? X + (IW - (row.length * cw + (row.length - 1) * gap)) / 2 + i * (cw + gap) : X + i * (cw + gap);
      s += box(x, y, cw, h, C.panel, C.panelEdge);
      s += `<path d="M${x + 1.5},${y + hh} L${x + 1.5},${y + 13} Q${x + 1.5},${y + 1.5} ${x + 13},${y + 1.5} L${x + cw - 13},${y + 1.5} Q${x + cw - 1.5},${y + 1.5} ${x + cw - 1.5},${y + 13} L${x + cw - 1.5},${y + hh} Z" fill="${C.teal}"/>`;
      s += block(x + cw / 2, y + (hh - heads[i].h) / 2, cw - 26, it.head, { size: 21, bold: true, anchor: 'middle' }).svg;
      s += stack(x + 15, y + hh + 12, cw - 30, it.lines, { size }, 7).svg;
    });
    y += h + gap;
  }
  return finish(title, sub, s, y, note);
}

// ---- Root with branches (stacked rows joined by a spine) ----
// root: { head, text? }; branches: { head, text }
export function branches(title, { sub, root, items, note }) {
  let y = startY(sub), s = '';
  const rp = [[root.head, { bold: true, size: 22 }]];
  if (root.text) rp.push([root.text, { size: 19 }]);
  const rm = stack(0, 0, IW - 60, rp);
  const rh = rm.h + 28;
  s += box(X, y, IW, rh, C.teal, C.tealDark, 2.5) + stack(X + 24, y + 14, IW - 60, rp).svg;
  const spineX = X + 26;
  const spineTop = y + rh;
  y += rh + 14;
  let lastMid = y;
  const bx = X + 62, bw = IW - 62;
  for (const it of items) {
    const parts = [[it.head, { bold: true, size: 21 }]];
    asList(it.text || []).forEach((x) => parts.push([x, { size: 19 }]));
    const m = stack(0, 0, bw - 36, parts);
    const h = m.h + 24;
    s += box(bx, y, bw, h, C.panel, C.panelEdge) + stack(bx + 18, y + 12, bw - 36, parts).svg;
    lastMid = y + h / 2;
    s += ln(spineX, lastMid, bx, lastMid);
    y += h + 10;
  }
  s += ln(spineX, spineTop, spineX, lastMid);
  return finish(title, sub, s, y + 4, note);
}

export { box, arr, ln, X, IW, noteStrip, finish, startY };
