// Local drawing helpers shared by the OxfordAQA International GCSE Sociology (9292) lesson figure scripts.
// Not a lesson script: it exports no slug or figures.
import { C, svg, t, arrow } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const W = 900;
const cw = (size, bold) => size * (bold ? 0.6 : 0.55);

export function wrap(text, maxW, size = 15, bold = false) {
  const max = Math.max(4, Math.floor(maxW / cw(size, bold)));
  const lines = [];
  let ln = '';
  for (const w of String(text).split(' ')) {
    if (ln && (ln + ' ' + w).length > max) { lines.push(ln); ln = w; } else ln = ln ? ln + ' ' + w : w;
  }
  if (ln) lines.push(ln);
  return lines;
}

// Card with a bold title and wrapped body (string or array of paragraphs).
export function measure(w, title, body, { size = 15, tsize = 18, pad = 16 } = {}) {
  const inner = w - 2 * pad;
  const tl = title ? wrap(title, inner, tsize, true) : [];
  const paras = (Array.isArray(body) ? body : body ? [body] : []).map((p) => wrap(p, inner, size));
  const bl = paras.reduce((n, p) => n + p.length, 0);
  const th = tl.length * tsize * 1.25;
  const bh = bl * size * 1.4 + (paras.length > 1 ? (paras.length - 1) * 6 : 0);
  return Math.ceil(pad + th + (tl.length && bl ? 8 : 0) + bh + pad - 2);
}

export function card(x, y, w, title, body, { fill = C.tealLight, edge = C.tealDark, size = 15, tsize = 18, pad = 16, h, center = false, tfill } = {}) {
  const H = h || measure(w, title, body, { size, tsize, pad });
  const inner = w - 2 * pad;
  const ax = center ? x + w / 2 : x + pad;
  const anchor = center ? 'middle' : 'start';
  let s = rect(x, y, w, H, fill, edge, 3, 14);
  let cy = y + pad + tsize * 0.85;
  if (title) {
    for (const l of wrap(title, inner, tsize, true)) { s += t(ax, cy, l, { size: tsize, weight: 700, anchor, fill: tfill || edge }); cy += tsize * 1.25; }
    cy += 8;
  }
  cy += size * 0.15;
  const paras = Array.isArray(body) ? body : body ? [body] : [];
  paras.forEach((p, i) => {
    for (const l of wrap(p, inner, size)) { s += t(ax, cy, l, { size, anchor }); cy += size * 1.4; }
    if (i < paras.length - 1) cy += 6;
  });
  return { svg: s, h: H };
}

// A row of cards of equal height. specs: [{title, body, fill, edge}]. Returns {svg, h}.
export function cardRow(x, y, totalW, gap, specs, opts = {}) {
  const n = specs.length;
  const w = (totalW - gap * (n - 1)) / n;
  const H = Math.max(...specs.map((s) => measure(w, s.title, s.body, { ...opts, ...s })));
  let out = '';
  specs.forEach((s, i) => { out += card(x + i * (w + gap), y, w, s.title, s.body, { ...opts, ...s, h: H }).svg; });
  return { svg: out, h: H };
}

// Finish a figure: place the white note panel at y, return the svg string with an integer height.
export function finish(title, body, y, noteLines, subtitle) {
  const n = note(50, y, 800, noteLines);
  noteLines.forEach((l) => { const s = Array.isArray(l) ? l[0] : l; if (s.length > 80) console.warn('LONG NOTE LINE (' + s.length + '): ' + s); });
  if (title.length > 44) console.warn('LONG TITLE: ' + title);
  return svg(W, Math.ceil(y + n.height + 36), title, body + n.svg, subtitle);
}

export { C, t, arrow, rect };
