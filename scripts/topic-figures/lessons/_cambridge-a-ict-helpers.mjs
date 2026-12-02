// Shared drawing helpers for the Cambridge A Level Information Technology (9626) revision-notes figures.
// All text is plain (callers write < > & directly); helpers escape it. Heights are always integers.
import { C, t, arrow, panel } from '../style.mjs';

export const W = 900;
export { C, arrow, panel };
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const T = (x, y, s, o = {}) => t(x, y, esc(s), o);
const MONO = "'DejaVu Sans Mono', 'Courier New', monospace";
export const TM = (x, y, s, { size = 18, fill = C.ink, anchor = 'start', weight = 400 } = {}) =>
  `<text x="${x}" y="${y}" font-family="${MONO}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;

// Greedy word wrap using a conservative character width (works with the fallback font as well).
export function wrap(s, maxW, size = 17, bold = false) {
  const cw = size * (bold ? 0.6 : 0.55);
  const max = Math.max(4, Math.floor(maxW / cw));
  const out = [];
  for (const para of String(s).split('\n')) {
    let line = '';
    for (const w of para.split(/\s+/).filter(Boolean)) {
      if (!line) line = w;
      else if ((line + ' ' + w).length <= max) line += ' ' + w;
      else { out.push(line); line = w; }
    }
    out.push(line);
  }
  return out;
}

// Centred lines of text
export const tc = (x, y, lines, o = {}, lh) =>
  lines.map((l, i) => {
    const [s, oo = {}] = Array.isArray(l) ? l : [l];
    return T(x, y + i * (lh || (o.size || 18) * 1.3), s, { anchor: 'middle', ...o, ...oo });
  }).join('');

// Card: rounded rect with bold head line and wrapped body. Returns { svg, h }.
export function card(x, y, w, head, body, { h, fill = C.panel, edge = C.panelEdge, size = 17, headSize, align = 'left', headFill = C.ink, bodyFill = C.ink, sw = 2.5, minH = 0, dashed = false, padTop } = {}) {
  const hs = headSize || size + 1;
  const pad = 14;
  const hl = head ? wrap(head, w - 2 * pad, hs, true) : [];
  const bl = body ? wrap(body, w - 2 * pad, size) : [];
  const need = pad + hl.length * hs * 1.3 + (hl.length && bl.length ? 4 : 0) + bl.length * size * 1.35 + pad - 2;
  const hh = Math.ceil(h || Math.max(need, minH));
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="12" fill="${fill}" stroke="${edge}" stroke-width="${sw}"${dashed ? ' stroke-dasharray="7 5"' : ''}/>`;
  const total = hl.length * hs * 1.3 + (hl.length && bl.length ? 4 : 0) + bl.length * size * 1.35;
  let yy = (padTop != null ? y + padTop : y + (hh - total) / 2) + hs * 0.95;
  const ax = align === 'center' ? x + w / 2 : x + pad;
  const anchor = align === 'center' ? 'middle' : 'start';
  hl.forEach((l) => { s += T(ax, yy, l, { size: hs, weight: 700, anchor, fill: headFill }); yy += hs * 1.3; });
  if (hl.length && bl.length) yy += 4 - hs * 0.95 + size * 0.95;
  else yy += size * 0.0;
  bl.forEach((l) => { s += T(ax, yy, l, { size, anchor, fill: bodyFill }); yy += size * 1.35; });
  return { svg: s, h: hh };
}

// Small pill/label
export const pill = (x, y, w, h, label, { fill = C.mustard, edge = C.ink, size = 16, weight = 700, color = C.ink } = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${edge}" stroke-width="2"/>` +
  T(x + w / 2, y + h / 2 + size * 0.35, label, { size, weight, anchor: 'middle', fill: color });

// Table with wrapped cells. widths: column widths; header: strings; rows: arrays of strings.
// opts.firstBold, opts.fills: per-row fill (optional), opts.colFill: per-column fill for body
export function table(x, y, widths, header, rows, { size = 16, pad = 10, headFill = C.tealDark, firstBold = true, rowFills, colFills, headSize } = {}) {
  const hs = headSize || size;
  let s = '';
  let cy = y;
  const lh = size * 1.32;
  if (header) {
    const hl = header.map((c, i) => wrap(c, widths[i] - 2 * pad, hs, true));
    const hh = Math.ceil(Math.max(...hl.map((l) => l.length)) * hs * 1.3 + pad * 1.2);
    let cx = x;
    header.forEach((c, i) => {
      s += `<rect x="${cx}" y="${cy}" width="${widths[i]}" height="${hh}" fill="${headFill}" stroke="${C.panel}" stroke-width="2"/>`;
      hl[i].forEach((l, k) => { s += T(cx + pad, cy + pad * 0.6 + hs * 0.95 + k * hs * 1.3, l, { size: hs, weight: 700, fill: '#ffffff' }); });
      cx += widths[i];
    });
    cy += hh;
  }
  rows.forEach((r, ri) => {
    const cells = r.map((c, i) => wrap(c, widths[i] - 2 * pad, size, firstBold && i === 0));
    const rh = Math.ceil(Math.max(...cells.map((l) => l.length)) * lh + pad * 1.1);
    let cx = x;
    r.forEach((c, i) => {
      const fill = (rowFills && rowFills[ri]) || (colFills && colFills[i]) || (ri % 2 ? '#f8faf9' : '#ffffff');
      s += `<rect x="${cx}" y="${cy}" width="${widths[i]}" height="${rh}" fill="${fill}" stroke="${C.panelEdge}" stroke-width="1.5"/>`;
      cells[i].forEach((l, k) => { s += T(cx + pad, cy + pad * 0.55 + size * 0.95 + k * lh, l, { size, weight: firstBold && i === 0 ? 700 : 400 }); });
      cx += widths[i];
    });
    cy += rh;
  });
  return { svg: s, h: cy - y };
}

export const hline = (x1, y1, x2, y2, col = C.ink, w = 3) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
export const footnote = (x, y, lines, o = {}) => lines.map((l, i) => T(x, y + i * 24, l, { size: 16, fill: C.muted, ...o })).join('');
