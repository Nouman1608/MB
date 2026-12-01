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
