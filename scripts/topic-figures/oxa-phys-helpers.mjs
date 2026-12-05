// Helpers shared by the OxfordAQA A-level Physics (9630) revision-notes figure scripts.
import { C, svg, panel, t, tl, arrow, path, dash, line, dot, rect, circ, poly, ray, dim, sine, box, hatch, ang, make, baseAxes, curve } from './aqa-a-physics-helpers.mjs';
export { C, svg, panel, t, tl, arrow, path, dash, line, dot, rect, circ, poly, ray, dim, sine, box, hatch, ang, make, baseAxes, curve };

// Rich text: V_{o} -> subscript, x^{2} -> superscript (legible, 75% size, shifted by dy)
export const R = (s) => {
  let out = '', open = false, last = 0, skipSpace = false;
  for (const m of s.matchAll(/([_^]){([^}]*)}/g)) {
    let seg = s.slice(last, m.index);
    if (skipSpace && seg.startsWith(' ')) seg = seg.slice(1);
    out += seg;
    if (open) { out += '</tspan>'; open = false; }
    const d = m[1] === '_' ? 5 : -7;
    const nxt = s[m.index + m[0].length];
    skipSpace = nxt === ' ';
    out += `<tspan dy="${d}" font-size="76%">${m[2]}</tspan><tspan dy="${-d}" dx="${nxt === ' ' ? 7 : 1}">`;
    open = true; last = m.index + m[0].length;
  }
  let seg = s.slice(last);
  if (skipSpace && seg.startsWith(' ')) seg = seg.slice(1);
  out += seg;
  if (open) out += '</tspan>';
  return out;
};
// rich text at a position
export const rt = (x, y, s, o = {}) => t(x, y, R(s), o);
// rich multi-line
export const rtl = (x, y, lines, o = {}, lh = (o.size || 18) * 1.35) => lines.map((s, i) => rt(x, y + i * lh, s, o)).join('');

// ---- circuit symbols (horizontal unless stated) ----
export const resH = (cx, cy, w = 70, h = 26) => rect(cx - w / 2, cy - h / 2, w, h, '#ffffff', C.ink, 3);
export const resV = (cx, cy, w = 70, h = 26) => rect(cx - h / 2, cy - w / 2, h, w, '#ffffff', C.ink, 3);
export const lampSym = (cx, cy, r = 22) => circ(cx, cy, r, '#ffffff', C.ink, 3) +
  line(cx - r * 0.7, cy - r * 0.7, cx + r * 0.7, cy + r * 0.7, C.ink, 3) + line(cx - r * 0.7, cy + r * 0.7, cx + r * 0.7, cy - r * 0.7, C.ink, 3);
export const meter = (cx, cy, L, r = 22) => circ(cx, cy, r, '#ffffff', C.ink, 3) + t(cx, cy + 8, L, { size: 22, weight: 700, anchor: 'middle' });
// cell on a horizontal wire: long plate (positive) on the left, short plate on the right unless flip
export const cellH = (cx, cy, flip = false) => {
  const a = flip ? 1 : -1;
  return line(cx + a * 7, cy - 22, cx + a * 7, cy + 22, C.ink, 4) + line(cx - a * 7, cy - 11, cx - a * 7, cy + 11, C.ink, 7);
};
// cell on a vertical wire: long plate (positive) on top unless flip
export const cellV = (cx, cy, flip = false) => {
  const a = flip ? 1 : -1;
  return line(cx - 22, cy + a * 7, cx + 22, cy + a * 7, C.ink, 4) + line(cx - 11, cy - a * 7, cx + 11, cy - a * 7, C.ink, 7);
};
export const capV = (cx, cy) => line(cx - 24, cy - 8, cx + 24, cy - 8, C.ink, 4) + line(cx - 24, cy + 8, cx + 24, cy + 8, C.ink, 4);
export const capH = (cx, cy) => line(cx - 8, cy - 24, cx - 8, cy + 24, C.ink, 4) + line(cx + 8, cy - 24, cx + 8, cy + 24, C.ink, 4);
export const jn = (x, y) => circ(x, y, 5, C.ink, C.ink, 1);
// wire with gaps handled by the caller: polyline through points
export const wire = (pts) => poly(pts, C.ink, 3);
// small tick on an axis with a label under (x axis) or left (y axis)
export const xtick = (x, y, lab, o = {}) => line(x, y - 6, x, y + 6, C.ink, 2.5) + rt(x, y + 28, lab, { size: 17, weight: 700, anchor: 'middle', ...o });
export const ytick = (x, y, lab, o = {}) => line(x - 6, y, x + 6, y, C.ink, 2.5) + rt(x - 12, y + 6, lab, { size: 17, weight: 700, anchor: 'end', ...o });
// filled polygon (shaded region)
export const shade = (pts, fill, op = 0.55) => `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${fill}" fill-opacity="${op}" stroke="none"/>`;
// a bordered label with white background (so guide lines never run through text)
export const tag = (x, y, s, { size = 17, weight = 700, fill = C.ink, anchor = 'middle', bg = '#ffffff' } = {}) => {
  const w = s.replace(/[_^]\{[^}]*\}/g, 'x').length * size * 0.56 + 10;
  const rx = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x - 5;
  return `<rect x="${rx.toFixed(1)}" y="${(y - size).toFixed(1)}" width="${w.toFixed(1)}" height="${size + 8}" fill="${bg}" fill-opacity="0.92"/>` + rt(x, y, s, { size, weight, fill, anchor });
};
