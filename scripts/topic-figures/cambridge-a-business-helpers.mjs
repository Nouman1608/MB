// Shared layout helpers for the Cambridge A Level Business (9609) topic figures.
// Auto-sized tables, flow chains and card grids. All text is wrapped by a rough Inter width estimate.
import { C, svg, panel, t } from './style.mjs';

export const W = 900;
export const esc = (s) => String(s).replace(/&(?!amp;|lt;|gt;|#)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const tx = (x, y, s, o = {}) => t(x, y, esc(s), o);
export const LH = (size) => Math.round(size * 1.34);
export const wrap = (s, px, size = 16, bold = false) => {
  const n = Math.max(4, Math.floor(px / (size * (bold ? 0.58 : 0.53))));
  const out = [];
  for (const p of String(s).split('\n')) {
    let cur = '';
    for (const w of p.split(' ')) {
      if (cur && (cur + ' ' + w).length > n) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
    }
    out.push(cur);
  }
  return out;
};
export const lines = (x, y, arr, o = {}) => arr.map((s, i) => tx(x, y + i * LH(o.size || 16), s, o)).join('');
export const box = (x, y, w, h, fill = C.panel, edge = C.panelEdge, rx = 12, sw = 2.5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${edge}" stroke-width="${sw}"/>`;
export const ln = (x1, y1, x2, y2, { color = C.ink, w = 2.5, dash = '' } = {}) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const parrow = (d, { color = C.ink, w = 3.5, marker = 'ah', dash = '' } = {}) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#${marker})"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;

// Cream takeaway strip. Returns { s, h }.
export function strip(y, head, body) {
  const bl = body ? wrap(body, 790, 16) : [];
  const h = 30 + LH(18) + (bl.length ? bl.length * LH(16) + 4 : 0);
  return { h, s: panel(30, y, 840, h, C.cream, C.olive) + tx(54, y + 34, head, { size: 18, weight: 700 }) + lines(54, y + 34 + LH(16) + 4, bl, { size: 16, fill: C.muted }) };
}

// Table. head: string[]; rows: string[][]; widths sum to 840. first column bold.
export function table({ title, sub, head, rows, widths, size = 16, take, takeHead = 'Remember', firstFill, y0 }) {
  let y = y0 || (sub ? 112 : 92);
  let b = '';
  const pad = 12;
  const cell = (cells, bold, fill, edge, hdr) => {
    const wrapped = cells.map((c, i) => wrap(c, widths[i] - 2 * pad, size, bold || (i === 0 && !hdr)));
    const h = Math.max(...wrapped.map((l) => l.length)) * LH(size) + 18;
    let x = 30;
    cells.forEach((c, i) => {
      b += `<rect x="${x}" y="${y}" width="${widths[i]}" height="${h}" fill="${fill}" stroke="${edge}" stroke-width="1.5"/>`;
      b += lines(x + pad, y + 10 + size, wrapped[i], { size, weight: bold || (i === 0 && !hdr) ? 700 : 400, fill: hdr ? C.ink : i === 0 ? C.ink : C.ink });
      x += widths[i];
    });
    y += h;
  };
  cell(head, true, C.teal, C.panelEdge, true);
  rows.forEach((r, i) => cell(r, false, i % 2 ? C.tealLight : C.panel, C.panelEdge, false));
  if (take) { y += 22; const s = strip(y, takeHead, take); b += s.s; y += s.h; }
  return svg(W, Math.ceil(y + 28), title, b, sub);
}

// Flow of boxes. steps: {h, b}. perRow boxes per row, joined by arrows (elbow to the next row).
export function flow({ title, sub, steps, perRow = 3, take, takeHead = 'Remember', size = 15, fills = [], loop = '' }) {
  const gap = 46, bw = Math.floor((840 - gap * (perRow - 1)) / perRow);
  const measured = steps.map((s) => ({ h: wrap(s.h, bw - 28, 17, true), b: s.b ? wrap(s.b, bw - 28, size) : [] }));
  let y = sub ? 116 : 96, body = '';
  for (let r = 0; r * perRow < steps.length; r++) {
    const row = measured.slice(r * perRow, r * perRow + perRow);
    const rh = Math.max(...row.map((m) => m.h.length * LH(17) + m.b.length * LH(size) + (m.b.length ? 8 : 0))) + 28;
    const centred = row.every((m) => !m.b.length);
    row.forEach((m, i) => {
      const x = 30 + i * (bw + gap), idx = r * perRow + i;
      body += box(x, y, bw, rh, fills[idx] || C.panel, C.panelEdge);
      body += lines(centred ? x + bw / 2 : x + 14, centred ? y + (rh - m.h.length * LH(17)) / 2 + 17 - 2 : y + 14 + 17, m.h, { size: 17, weight: 700, anchor: centred ? 'middle' : 'start' });
      body += lines(x + 14, y + 14 + 17 + m.h.length * LH(17) + 8 - 4, m.b, { size, fill: C.muted });
      if (i < row.length - 1) body += parrow(`M${x + bw + 6},${y + rh / 2} L${x + bw + gap - 8},${y + rh / 2}`);
    });
    const next = (r + 1) * perRow < steps.length;
    if (next) {
      const lx = 30 + (row.length - 1) * (bw + gap) + bw / 2;
      body += parrow(`M${lx},${y + rh + 4} L${lx},${y + rh + 22} L${30 + bw / 2},${y + rh + 22} L${30 + bw / 2},${y + rh + 40}`);
    }
    if (loop && !next) {
      const lx = 30 + (row.length - 1) * (bw + gap) + bw / 2, fx = 30 + bw / 2;
      body += parrow(`M${lx},${y + rh + 4} L${lx},${y + rh + 40} L${fx},${y + rh + 40} L${fx},${y + rh + 8}`, { color: C.tealDark, marker: 'ahT' });
      body += tx(450, y + rh + 28, loop, { size: 15, anchor: 'middle', fill: C.tealDark, weight: 700 });
      y += 40;
    }
    y += rh + (next ? 48 : 0);
  }
  if (take) { y += 26; const s = strip(y, takeHead, take); body += s.s; y += s.h; }
  return svg(W, Math.ceil(y + 28), title, body, sub);
}

// Card grid. items: {h, b, fill?}. cols per row.
export function cards({ title, sub, items, cols = 2, take, takeHead = 'Remember', size = 16, gap = 20 }) {
  const bw = Math.floor((840 - gap * (cols - 1)) / cols);
  let y = sub ? 116 : 96, body = '';
  for (let r = 0; r * cols < items.length; r++) {
    const row = items.slice(r * cols, r * cols + cols);
    const ms = row.map((it) => ({ h: wrap(it.h, bw - 32, 18, true), b: it.b ? wrap(it.b, bw - 32, size) : [] }));
    const rh = Math.max(...ms.map((m) => m.h.length * LH(18) + m.b.length * LH(size) + (m.b.length ? 8 : 0))) + 30;
    row.forEach((it, i) => {
      const x = 30 + i * (bw + gap), m = ms[i];
      body += box(x, y, bw, rh, it.fill || C.panel, it.edge || C.panelEdge);
      body += lines(x + 16, y + 16 + 18, m.h, { size: 18, weight: 700, fill: it.hfill || C.ink });
      body += lines(x + 16, y + 16 + 18 + m.h.length * LH(18) + 4, m.b, { size, fill: C.muted });
    });
    y += rh + gap;
  }
  y -= gap;
  if (take) { y += 24; const s = strip(y, takeHead, take); body += s.s; y += s.h; }
  return svg(W, Math.ceil(y + 28), title, body, sub);
}

export const make = (slug) => {
  const figures = [];
  return { slug, figures, add: (name, svgText, alt, caption, after) => figures.push({ name, svg: svgText, alt, caption, after }) };
};
export { C, svg, panel, t };
