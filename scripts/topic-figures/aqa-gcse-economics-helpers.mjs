// Shared helpers for the AQA GCSE Economics (8136) figures: wrapped text cards and flow arrows.
import { C, t, arrow } from './style.mjs';
import { rect } from './shapes.mjs';

export const W = 900;
const CHAR = 0.52; // average glyph width as a fraction of font size (safe for the DejaVu fallback)

export function wrap(s, size, width, k = CHAR) {
  const max = Math.max(6, Math.floor(width / (size * k)));
  const out = [];
  let cur = '';
  for (const w of s.split(' ')) {
    if (cur && (cur + ' ' + w).length > max) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
  }
  if (cur) out.push(cur);
  return out;
}

// A coloured card: bold title then wrapped body paragraphs. Returns { svg, h }. Pass h to force a height.
export function card(x, y, w, { title, body = [], fill = '#ffffff', edge = C.panelEdge, tsize = 20, bsize = 15, h, tcol = C.ink, bcol = C.ink, gap = 6, pgap = 8 }) {
  const lh = bsize * 1.32;
  const tl = title ? wrap(title, tsize, w - 32, 0.6) : [];
  const paras = body.map((p) => wrap(p, bsize, w - 32));
  const nLines = paras.reduce((n, p) => n + p.length, 0);
  const need = 16 + tl.length * (tsize * 1.25) + (tl.length && paras.length ? gap : 0) + nLines * lh + Math.max(0, paras.length - 1) * pgap + 16;
  const height = h || Math.ceil(need);
  let s = rect(x, y, w, height, fill, edge, 3, 14);
  let yy = y + 16 + tsize * 0.9;
  tl.forEach((l) => { s += t(x + 16, yy, l, { size: tsize, weight: 700, fill: tcol }); yy += tsize * 1.25; });
  if (tl.length) yy += gap - 4;
  paras.forEach((p, pi) => {
    if (pi) yy += pgap;
    p.forEach((l) => { s += t(x + 16, yy + bsize * 0.2, l, { size: bsize, fill: bcol }); yy += lh; });
  });
  return { svg: s, h: height };
}

// Centered wrapped label (for use on arrows or free text)
export function label(cx, y, text, { size = 15, width = 220, weight = 700, fill = C.ink, anchor = 'middle' } = {}) {
  return wrap(text, size, width).map((l, i) => t(cx, y + i * size * 1.3, l, { size, weight, fill, anchor })).join('');
}

export { arrow };
