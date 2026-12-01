// Small drawing helpers shared by the OxfordAQA International GCSE Physics (9203) figure scripts.
import { C, svg, panel, t, tl, arrow, path } from './style.mjs';
import { axes as baseAxes, dash, line, dot, rect } from './shapes.mjs';

export { C, svg, panel, t, tl, arrow, path, dash, line, dot, rect, baseAxes };

export const circ = (cx, cy, r, fill = C.panel, edge = C.ink, sw = 3) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${edge}" stroke-width="${sw}"/>`;
export const poly = (pts, c = C.ink, w = 3, fill = 'none') =>
  `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
export const mark = (c) => (c === C.rust ? 'ahR' : c === C.tealDark ? 'ahT' : c === C.olive ? 'ahO' : 'ah');
// arrow with matching coloured head
export const ray = (x1, y1, x2, y2, c = C.rust, w = 3.5, d = '') => arrow(x1, y1, x2, y2, { color: c, w, marker: mark(c), dash: d });
// double-headed dimension arrow with optional label
export const dim = (x1, y1, x2, y2, label, { color = C.ink, lx, ly, size = 17, anchor = 'middle' } = {}) => {
  const m = mark(color);
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.5" marker-start="url(#${m})" marker-end="url(#${m})"/>` +
    (label ? t(lx ?? (x1 + x2) / 2, ly ?? (y1 + y2) / 2 - 8, label, { size, anchor, weight: 700, fill: color }) : '');
};
// sine path from x1 to x2 about y0
export const sine = (x1, x2, y0, a, lam, ph = 0, step = 3) => {
  let d = '';
  for (let x = x1; x <= x2 + 0.01; x += step) d += (d ? 'L' : 'M') + x.toFixed(1) + ',' + (y0 - a * Math.sin(((x - x1) / lam) * 2 * Math.PI + ph)).toFixed(1);
  return d;
};
// boxed text: centred lines
export const box = (x, y, w, h, lines, { fill = C.cream, edge = C.olive, size = 18, weight = 600, lh = 26, fillText = C.ink } = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${edge}" stroke-width="2.5"/>` +
  tl(x + w / 2, y + h / 2 - ((lines.length - 1) * lh) / 2 + size * 0.35, lines, { size, weight, anchor: 'middle', fill: fillText }, lh);
// hatched ground / mirror line (below=true hatches under the line)
export const hatch = (x1, y, x2, below = true) => {
  let s = line(x1, y, x2, y, C.ink, 5);
  for (let x = x1 + 6; x < x2; x += 16) s += line(x, y + (below ? 3 : -3), x - 10, y + (below ? 15 : -15), C.ink, 1.5);
  return s;
};
// angle arc centred (cx,cy) from screen angle a1 to a2 (radians) with label
export const ang = (cx, cy, r, a1, a2, lbl, lx, ly, col = C.ink) => {
  const p = (a) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  return `<path d="M${p(a1)} A${r},${r} 0 0 ${a2 > a1 ? 1 : 0} ${p(a2)}" fill="none" stroke="${col}" stroke-width="2"/>` + t(lx, ly, lbl, { size: 17, weight: 700, anchor: 'middle', fill: col });
};
// registry
export function make(slug) {
  const figures = [];
  const add = (name, svgText, alt, caption, after) => figures.push({ name, svg: svgText, alt, caption, after });
  return { slug, figures, add };
}
