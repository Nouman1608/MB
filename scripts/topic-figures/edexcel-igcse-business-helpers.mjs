// Shared drawing helpers for the Edexcel IGCSE Business (4BS1) figures.
// card() and label() throw at build time if a line is estimated to be wider than its box.
import { C, svg, t, arrow } from './style.mjs';
import { rect } from './shapes.mjs';

export { C, svg, t, arrow, rect };
export const W = 900;
export const FILL = { teal: [C.tealLight, C.tealDark], sand: [C.cream, C.olive], rust: ['#f3d9c8', C.rust], blue: ['#dbe6f4', C.blue], white: ['#ffffff', C.panelEdge] };

const plain = (s) => s.replace(/&[a-z]+;/g, 'x');
export const est = (s, size, weight = 400) => plain(s).length * size * (weight >= 700 ? 0.56 : 0.50);
function chk(s, size, maxw, weight, where) {
  if (est(s, size, weight) > maxw) throw new Error(`overflow (${Math.round(est(s, size, weight))} > ${maxw}) in ${where || ''}: ${s}`);
}

// Titled box. lines: array of strings or [string, opts].
export function card(x, y, w, h, title, lines = [], { color = 'teal', size = 17, tsize = 19, lh = 25, center = false, tfill = C.ink, top = 34 } = {}) {
  const [fill, edge] = FILL[color];
  const o = [rect(x, y, w, h, fill, edge, 3, 14)];
  const ax = center ? x + w / 2 : x + 18;
  const anchor = center ? 'middle' : 'start';
  const tl = Array.isArray(title) ? title : [title];
  tl.forEach((s, i) => { chk(s, tsize, w - 30, 700, 'title'); o.push(t(ax, y + top + i * (tsize + 5), s, { size: tsize, weight: 700, anchor, fill: tfill })); });
  const y0 = y + top + (tl.length - 1) * (tsize + 5) + 30;
  lines.forEach((l, i) => {
    const [s, op = {}] = Array.isArray(l) ? l : [l];
    chk(s, op.size || size, w - 30, op.weight || 400, 'line');
    o.push(t(ax, y0 + i * lh, s, { size, anchor, ...op }));
  });
  return o.join('');
}

// Small label centred in a pill / box
export function pill(x, y, w, h, text, { color = 'sand', size = 17, weight = 700 } = {}) {
  const [fill, edge] = FILL[color];
  chk(text, size, w - 16, weight, 'pill');
  return rect(x, y, w, h, fill, edge, 2.5, h / 2) + t(x + w / 2, y + h / 2 + size * 0.35, text, { size, weight, anchor: 'middle' });
}

// Plain text block (lines) with overflow check
export function text(x, y, lines, { size = 17, lh = 25, maxw = 840, ...op } = {}) {
  return lines.map((s, i) => { chk(s, size, maxw, op.weight || 400, 'text'); return t(x, y + i * lh, s, { size, ...op }); }).join('');
}

export const down = (x, y1, y2, color = C.ink, marker = 'ah') => arrow(x, y1, x, y2, { color, marker });
export const right = (x1, x2, y, color = C.ink, marker = 'ah') => arrow(x1, y, x2, y, { color, marker });

export const body = (parts) => parts.flat().join('\n');
