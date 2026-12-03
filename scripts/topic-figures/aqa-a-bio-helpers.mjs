// Small helpers shared by the AQA A-level Biology (7402) revision-notes figures.
import { C, t, arrow, panel } from './style.mjs';

export const W = 900;
const CW = 0.53; // average glyph width / font size (conservative)

// Greedy word wrap to a pixel width.
export function wrap(s, width, size = 18, weight = 400) {
  const max = Math.max(4, Math.floor(width / (size * (weight >= 700 ? CW + 0.06 : CW))));
  const out = [];
  let cur = '';
  for (const w of String(s).split(' ')) {
    if (cur && (cur + ' ' + w).length > max) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
  }
  if (cur) out.push(cur);
  return out;
}

// Rounded box with wrapped, centred text. head = optional bold first paragraph.
// Returns { svg, h }.
export function card(x, y, w, text, { head = null, size = 18, fill = '#ffffff', edge = C.panelEdge, headFill = C.ink, minH = 0, pad = 14, sw = 2.5, rx = 12, align = 'middle', textFill = C.ink } = {}) {
  const lh = size * 1.3;
  const hl = head ? wrap(head, w - 2 * pad, size, 700) : [];
  const bl = text ? (Array.isArray(text) ? text : [text]).flatMap((p) => wrap(p, w - 2 * pad, size)) : [];
  const n = hl.length + bl.length;
  const h = Math.max(minH, Math.round(n * lh + 2 * pad - (lh - size) + 2));
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${edge}" stroke-width="${sw}"/>`;
  const top = y + (h - (n * lh - (lh - size))) / 2 + size * 0.82;
  const tx = align === 'middle' ? x + w / 2 : x + pad;
  hl.forEach((l, i) => { s += t(tx, top + i * lh, l, { size, weight: 700, anchor: align, fill: headFill }); });
  bl.forEach((l, i) => { s += t(tx, top + (hl.length + i) * lh, l, { size, anchor: align, fill: textFill }); });
  return { svg: s, h };
}

// Vertical chain of cards joined by arrows. items: [text | {text, head, fill, edge}]
// Returns { svg, y } where y is the bottom of the last card.
export function chain(items, { x = 100, w = 700, y = 120, gap = 28, size = 18, ac = C.ink, marker = 'ah' } = {}) {
  let s = '';
  let cy = y;
  items.forEach((it, i) => {
    const o = typeof it === 'string' ? { text: it } : it;
    const c = card(x, cy, w, o.text, { head: o.head, size, fill: o.fill || '#ffffff', edge: o.edge || C.panelEdge, minH: o.minH || 0 });
    s += c.svg;
    cy += c.h;
    if (i < items.length - 1) { s += arrow(x + w / 2, cy + 2, x + w / 2, cy + gap - 2, { color: ac, marker, w: 3 }); cy += gap; }
  });
  return { svg: s, y: cy };
}

export const numB = (cx, cy, n, fill = C.ink) =>
  `<circle cx="${cx}" cy="${cy}" r="15" fill="${fill}"/>` + t(cx, cy + 6, String(n), { size: 17, weight: 700, fill: '#ffffff', anchor: 'middle' });

export const footer = (y, lines, x = 40, w = 820, opts = {}) => {
  const size = opts.size || 17;
  const ls = lines.flatMap((l) => (Array.isArray(l) ? wrap(l[0], w - 40, size, (l[1] && l[1].weight) || 400).map((x2) => [x2, l[1] || {}]) : wrap(l, w - 40, size).map((x2) => [x2])));
  const lh = 26;
  const h = ls.length * lh + 30;
  let s = panel(x, y, w, h, '#ffffff', C.panelEdge);
  ls.forEach(([txt, o = {}], i) => { s += t(x + 20, y + 32 + i * lh, txt, { size, ...o }); });
  return { svg: s, h };
};
