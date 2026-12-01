// Small helpers for the OCR A Level Biology figures: word wrap and a labelled card.
import { t } from '../style.mjs';
import { rect } from '../shapes.mjs';

export function wrap(s, n) {
  const out = []; let cur = '';
  for (const w of s.split(' ')) {
    if ((cur + ' ' + w).trim().length > n) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim();
  }
  if (cur) out.push(cur);
  return out;
}

// Draws wrapped text lines starting at y; returns the next free y.
export function para(o, x, y, s, n, opts = {}, lh = 22) {
  for (const l of wrap(s, n)) { o.push(t(x, y, l, opts)); y += lh; }
  return y;
}

export const card = (o, x, y, w, h, fill, edge) => o.push(rect(x, y, w, h, fill, edge, 3.5, 16));

// A rounded box with a bold head and wrapped centred body text. n = wrap width in characters.
export function wbox(o, x, y, w, h, head, body, n, fill, edge, { size = 16 } = {}) {
  o.push(rect(x, y, w, h, fill, edge, 3, 12));
  const lines = body ? wrap(body, n) : [];
  const hl = head ? (Array.isArray(head) ? head : [head]) : [];
  const lh = size * 1.3, hh = hl.length * (size + 6) * 1.3, total = hh + lines.length * lh;
  let yy = y + h / 2 - total / 2 + size;
  hl.forEach((hx) => { o.push(t(x + w / 2, Math.round(yy), hx, { size: size + 2, weight: 700, anchor: 'middle', fill: edge })); yy += (size + 6) * 1.3; });
  lines.forEach((l) => { o.push(t(x + w / 2, Math.round(yy), l, { size, anchor: 'middle' })); yy += lh; });
}

// A rounded box with centred text lines. Pushes svg into o.
export function box(o, x, y, w, h, lines, fill, edge, { size = 17, weight = 400, fill: tc } = {}) {
  o.push(rect(x, y, w, h, fill, edge, 3, 12));
  const lh = size * 1.3;
  const y0 = y + h / 2 - (lines.length - 1) * lh / 2 + size * 0.35;
  lines.forEach((l, i) => o.push(t(x + w / 2, Math.round(y0 + i * lh), l, { size, weight, anchor: "middle", fill: tc })));
}

