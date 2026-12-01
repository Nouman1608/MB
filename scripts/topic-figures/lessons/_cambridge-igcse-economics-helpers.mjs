// Shared helpers for the Cambridge IGCSE Economics 0455 figure scripts.
// All figures are conceptual: labels are only definitions, formulas and structure printed on both the study guide and its revision notes.
export * from './_cambridge-o-level-economics-helpers.mjs';
import { C, t, arrow, rect, line, dot, svg, W, note, wrap } from './_cambridge-o-level-economics-helpers.mjs';

export const BLUE = '#dfe9f6';
export const ORANGE = '#f3d9c8';
export const GREEN = '#e2efd6';

// Unit-square mapping into an axes box: origin (ox,oy), width aw, height ah, x range 0..xr, y range 0..1.
export const U = (ox, oy, aw, ah, xr = 1) => ({
  X: (x) => Math.round((ox + (x / xr) * aw) * 10) / 10,
  Y: (y) => Math.round((oy - y * ah) * 10) / 10,
});
export const ln = (u, x1, y1, x2, y2, col = C.ink, w = 5) => line(u.X(x1), u.Y(y1), u.X(x2), u.Y(y2), col, w);
export const pt = (u, x, y, fill = C.mustard, r = 9) => dot(u.X(x), u.Y(y), fill, r);
export const arr = (u, x1, y1, x2, y2, o = {}) => arrow(u.X(x1), u.Y(y1), u.X(x2), u.Y(y2), { w: 4, ...o });
export const dsh = (u, x1, y1, x2, y2, col = C.muted, w = 2) =>
  `<line x1="${u.X(x1)}" y1="${u.Y(y1)}" x2="${u.X(x2)}" y2="${u.Y(y2)}" stroke="${col}" stroke-width="${w}" stroke-dasharray="6 6"/>`;

// Small axes with arrowheads (for multi-panel figures).
export const mini = (ox, oy, aw, ah, xl = 'Q', yl = 'P') => [
  arrow(ox, oy, ox + aw, oy, { w: 2.5 }),
  arrow(ox, oy, ox, oy - ah, { w: 2.5 }),
  t(ox + aw + 4, oy + 22, xl, { size: 16, weight: 700, anchor: 'end' }),
  t(ox - 8, oy - ah - 8, yl, { size: 16, weight: 700, anchor: 'end' }),
].join('');

// Wrapped multi-line text block.
export function para(x, y, s, n, { size = 16, lh = size * 1.35, weight = 400, fill = C.ink, anchor = 'start' } = {}) {
  const ls = wrap(s, n);
  return { svg: ls.map((l, i) => t(x, y + i * lh, l, { size, weight, fill, anchor })).join(''), lines: ls.length, lh };
}

// Rounded card with a bold title and wrapped lines, vertically sized by caller.
export function box(x, y, w, h, head, lines, { fill = C.tealLight, edge = C.tealDark, size = 16, lh = 21, hsize = 18, anchor = 'start', hfill } = {}) {
  const cx = anchor === 'middle' ? x + w / 2 : x + 16;
  let s = rect(x, y, w, h, fill, edge, 3, 14);
  let yy = y + 12 + hsize;
  if (head) {
    const hl = Array.isArray(head) ? head : [head];
    for (const l of hl) { s += t(cx, yy, l, { size: hsize, weight: 700, fill: hfill || edge, anchor }); yy += hsize + 4; }
    yy += 2;
  } else yy -= 6;
  for (const l of lines) { s += t(cx, yy, l, { size, anchor }); yy += lh; }
  return s;
}

export const finishFig = (title, parts, y, lines, subtitle, h) => {
  const n = note(50, y, 800, lines);
  parts.push(n.svg);
  return svg(W, Math.ceil(h || y + n.height + 36), title, parts.join('\n'), subtitle);
};
