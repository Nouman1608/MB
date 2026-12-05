// Shared helpers for the Cambridge IGCSE ICT (0417) revision-notes figures.
// Builds on the A Level ICT helper set (text escaping, card, table, wrap). Heights are always integers.
import { svg } from '../style.mjs';
import { C, W, T, TM, card, tc, arrow, panel, table, pill, wrap, hline } from './_cambridge-a-ict-helpers.mjs';

export { C, W, T, TM, card, tc, arrow, panel, table, pill, wrap, hline };
export const TOP = 92;

// Build one figure. build() returns { svg, h } where h is the bottom y of the content (absolute).
export function fig({ name, after, title, alt, caption, subtitle }, build) {
  const r = build();
  const top = subtitle ? 112 : 112;
  return { name, after, svg: svg(W, Math.ceil(r.h) + 28, title, r.svg, subtitle), alt, caption, _top: top };
}

// A row of equal cards joined by arrows. items: [{head, body, fill, edge}] -> { svg, h (bottom y), centres }
export function flowRow(y, items, { x0 = 20, width = 860, gap = 46, h, size = 17, arrows = true, headSize } = {}) {
  const n = items.length;
  const w = (width - gap * (n - 1)) / n;
  let s = '';
  let hh = h;
  if (!hh) {
    hh = Math.max(...items.map((it) => card(0, 0, w, it.head, it.body, { size, headSize, align: 'center' }).h));
  }
  items.forEach((it, i) => {
    const x = x0 + i * (w + gap);
    s += card(x, y, w, it.head, it.body, { h: hh, fill: it.fill || C.panel, edge: it.edge || C.panelEdge, size, headSize, align: 'center', headFill: it.headFill || C.ink }).svg;
    if (arrows && i < n - 1) s += arrow(x + w + 4, y + hh / 2, x + w + gap - 4, y + hh / 2, {});
  });
  return { svg: s, h: y + hh, w };
}

// A vertical stack of cards joined by down arrows.
export function flowCol(x, y, w, items, { gap = 34, size = 17, h, arrows = true, headSize } = {}) {
  let s = '';
  let cy = y;
  items.forEach((it, i) => {
    const c = card(x, cy, w, it.head, it.body, { h: it.h || h, fill: it.fill || C.panel, edge: it.edge || C.panelEdge, size, headSize, align: it.align || 'center' });
    s += c.svg;
    cy += c.h;
    if (arrows && i < items.length - 1) { s += arrow(x + w / 2, cy + 3, x + w / 2, cy + gap - 3, {}); cy += gap; }
  });
  return { svg: s, h: cy };
}

// A grid of cards (columns equal width). Returns bottom y.
export function cardGrid(y, items, cols, { x0 = 20, width = 860, gap = 20, size = 17, headSize, minH = 0 } = {}) {
  const w = (width - gap * (cols - 1)) / cols;
  let s = '';
  let cy = y;
  for (let r = 0; r < items.length; r += cols) {
    const rowItems = items.slice(r, r + cols);
    const hh = Math.max(minH, ...rowItems.map((it) => card(0, 0, w, it.head, it.body, { size, headSize }).h));
    rowItems.forEach((it, i) => {
      s += card(x0 + i * (w + gap), cy, w, it.head, it.body, { h: hh, fill: it.fill || C.panel, edge: it.edge || C.panelEdge, size, headSize, headFill: it.headFill || C.ink }).svg;
    });
    cy += hh + gap;
  }
  return { svg: s, h: cy - gap };
}

// A plain table figure body starting at TOP.
export function tableBody(widths, header, rows, o = {}) {
  const t = table(20, TOP, widths, header, rows, { size: 17, ...o });
  return { svg: t.svg, h: TOP + t.h };
}

// A rounded labelled box with fixed size and centred wrapped text (no bold head split).
export function box(x, y, w, h, label, { fill = C.panel, edge = C.panelEdge, size = 17, weight = 700, color = C.ink, sub } = {}) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${edge}" stroke-width="2.5"/>`;
  const lines = wrap(label, w - 16, size, weight >= 600);
  const subLines = sub ? wrap(sub, w - 16, size - 2) : [];
  const tot = lines.length * size * 1.25 + subLines.length * (size - 2) * 1.25;
  let yy = y + (h - tot) / 2 + size * 0.95;
  lines.forEach((l) => { s += T(x + w / 2, yy, l, { size, weight, anchor: 'middle', fill: color }); yy += size * 1.25; });
  subLines.forEach((l) => { s += T(x + w / 2, yy, l, { size: size - 2, anchor: 'middle', fill: C.muted }); yy += (size - 2) * 1.25; });
  return s;
}

// A key (legend) row: [{fill, label}] placed at x,y. Returns svg.
export function key(x, y, items, { size = 16, gap = 24 } = {}) {
  let s = '';
  let cx = x;
  items.forEach((it) => {
    s += `<rect x="${cx}" y="${y - 14}" width="20" height="20" rx="4" fill="${it.fill}" stroke="${C.ink}" stroke-width="2"/>`;
    s += T(cx + 28, y + 2, it.label, { size });
    cx += 28 + it.label.length * size * 0.55 + gap;
  });
  return s;
}

// Numbered vertical steps joined by arrows. steps: [[head, body]]; hl: indices drawn in teal with an optional bracket label.
// Returns { svg, h }. x = left of the cards, w = card width.
export function stepsCol(steps, { x = 90, w = 520, h = 58, gap = 22, hl = [], hlLabel, hlSub, hlFrom, hlTo, size = 16 } = {}) {
  let s = '';
  let y = TOP;
  const ys = [];
  const hs = [];
  steps.forEach(([a, b], i) => {
    const on = hl.includes(i);
    const hh = Math.max(h, card(0, 0, w, a, b, { size, align: 'center' }).h);
    hs.push(hh);
    s += `<circle cx="${x - 36}" cy="${y + hh / 2}" r="17" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>` + T(x - 36, y + hh / 2 + 6, String(i + 1), { size: 18, weight: 700, anchor: 'middle' });
    s += card(x, y, w, a, b, { h: hh, size, fill: on ? C.tealLight : C.panel, edge: on ? C.tealDark : C.panelEdge, align: 'center' }).svg;
    ys.push(y);
    y += hh;
    if (i < steps.length - 1) { s += arrow(x + w / 2, y + 2, x + w / 2, y + gap - 2, {}); y += gap; }
  });
  if (hlLabel) {
    const top = ys[hlFrom], bot = ys[hlTo] + hs[hlTo], bx = x + w + 24;
    s += `<path d="M${bx - 8},${top} L${bx + 8},${top} L${bx + 8},${bot} L${bx - 8},${bot}" fill="none" stroke="${C.tealDark}" stroke-width="3.5"/>`;
    s += card(bx + 24, top + 6, 190, hlLabel, hlSub || '', { h: bot - top - 12, size, fill: C.tealLight, edge: C.tealDark, align: 'center' }).svg;
  }
  return { svg: s, h: y };
}

// A panel with a bold heading and a bulleted list (items wrapped to the panel width). Returns { svg, h }.
export function listPanel(x, y, w, head, items, { fill = C.panel, edge = C.panelEdge, size = 16, h, headFill = C.ink } = {}) {
  const lh = size * 1.3;
  const lines = [];
  items.forEach((it) => { wrap(it, w - 16 - 32, size).forEach((l, k) => lines.push([k === 0 ? '• ' : '   ', l])); });
  const hh = h || Math.ceil(16 + 24 + (head.includes('\n') ? 24 : 0) + lines.length * lh + 14);
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="12" fill="${fill}" stroke="${edge}" stroke-width="2.5"/>`;
  let yy = y + 30;
  head.split('\n').forEach((hl) => { s += T(x + 16, yy, hl, { size: size + 2, weight: 700, fill: headFill }); yy += 24; });
  yy += 4;
  lines.forEach(([b, l]) => { if (b === '• ') s += T(x + 16, yy, '•', { size }); s += T(x + 32, yy, l, { size }); yy += lh; });
  return { svg: s, h: hh };
}
