// Local helpers for the Edexcel International GCSE Economics (4EC1) topic figures.
import { C, svg, t, arrow } from './style.mjs';
import { rect, note, line, dash, dot } from './shapes.mjs';

export const W = 900;
export { C, svg, t, arrow, rect, note, line, dash, dot };

// Word-wrap by an estimated pixel width.
export function wrap(s, widthPx, size = 16) {
  const max = Math.max(4, Math.floor(widthPx / (size * 0.54)));
  const out = []; let ln = '';
  s.split(' ').forEach((w) => {
    if ((ln + ' ' + w).trim().length > max && ln) { out.push(ln.trim()); ln = w; } else ln += ' ' + w;
  });
  if (ln.trim()) out.push(ln.trim());
  return out;
}

// Centred or left paragraph; returns {svg, end} where end is the y after the last line.
export function para(x, y, s, widthPx, { size = 16, weight = 400, fill = C.ink, anchor = 'middle', lh } = {}) {
  const lines = wrap(s, widthPx, size);
  const step = lh || Math.round(size * 1.32);
  return { svg: lines.map((l, i) => t(x, y + i * step, l, { size, weight, fill, anchor })).join(''), end: y + lines.length * step, n: lines.length };
}

// A rounded card with a bold title and wrapped body lines (centred).
export function card(x, y, w, h, title, body, fill, edge, { tsize = 20, bsize = 15, sub } = {}) {
  let s = rect(x, y, w, h, fill, edge, 3.5, 14);
  let yy = y + 32;
  const tp = para(x + w / 2, yy, title, w - 24, { size: tsize, weight: 700, fill: edge });
  s += tp.svg; yy = tp.end + 2;
  if (sub) { const sp = para(x + w / 2, yy, sub, w - 24, { size: bsize, weight: 700 }); s += sp.svg; yy = sp.end + 2; }
  const bp = para(x + w / 2, yy + 4, body, w - 28, { size: bsize });
  s += bp.svg;
  return s;
}

// Finish a figure: body drawn down to bodyH, then the white note panel, integer height.
export function finish(title, body, bodyH, noteLines, subtitle) {
  const n = note(50, bodyH, 800, noteLines);
  return svg(W, Math.ceil(bodyH + n.height + 36), title, body + n.svg, subtitle);
}

export const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
export const PAL = {
  teal: [C.tealLight, C.tealDark], gold: [C.cream, C.olive], blue: ['#dfe9f6', C.blue], rust: ['#f3d9c8', C.rust],
};

// Vertically centred paragraph around cy.
export function midpara(cx, cy, s, widthPx, opts = {}) {
  const size = opts.size || 16, lh = opts.lh || Math.round(size * 1.32);
  const n = wrap(s, widthPx, size).length;
  return para(cx, cy - ((n - 1) * lh) / 2 + size * 0.35, s, widthPx, opts);
}
