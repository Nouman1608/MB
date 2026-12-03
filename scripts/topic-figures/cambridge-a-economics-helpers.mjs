// Shared drawing helpers for the Cambridge A Level Economics 9708 figures.
// Content comes from the 9708 revision notes and study guides; curve shapes are schematic unless a figure says otherwise.
import { C, svg, panel, t, arrow } from './style.mjs';
import { axes, dash, line, dot, rect, note } from './shapes.mjs';

export { C, svg, panel, t, arrow, axes, dash, line, dot, rect, note };
export const W = 900;

// Text box. txt is a string or an array of lines; centred in the box.
export function box(x, y, w, h, txt, { fill = C.tealLight, size = 17, weight = 700, ink = C.ink, edge = C.panelEdge } = {}) {
  const ls = Array.isArray(txt) ? txt : [txt];
  const lh = size * 1.3;
  const top = y + h / 2 - ((ls.length - 1) * lh) / 2 + size * 0.35;
  return panel(x, y, w, h, fill, edge) + ls.map((s, i) => t(x + w / 2, top + i * lh, s, { size, weight, fill: ink, anchor: 'middle' })).join('');
}

// Left-aligned lines of text.
export function lines(x, y, ls, { size = 17, weight = 400, fill = C.ink, lh } = {}) {
  const step = lh || size * 1.4;
  return ls.map((s, i) => t(x, y + i * step, s, { size, weight, fill })).join('');
}

export const cap = (x, y, s, fill = C.ink, size = 17, anchor = 'start') => t(x, y, s, { size, weight: 700, fill, anchor });

export const poly = (pts, col = C.ink, w = 4, dashA = '') =>
  `<polyline points="${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dashA ? ` stroke-dasharray="${dashA}"` : ''}/>`;

export const area = (pts, fill, op = 0.55, edge = 'none') =>
  `<polygon points="${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="${fill}" fill-opacity="${op}" stroke="${edge}" stroke-width="2"/>`;

export const sample = (f, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = a + ((b - a) * i) / n; return [x, f(x)]; });

// Straight arrow with a coloured head (colour key: ink, tealDark, rust, olive).
export const arr = (x1, y1, x2, y2, c = 'ink') => {
  const m = { ink: ['ah', C.ink], teal: ['ahT', C.tealDark], rust: ['ahR', C.rust], olive: ['ahO', C.olive] }[c];
  return arrow(x1, y1, x2, y2, { color: m[1], marker: m[0] });
};

// Small coordinate-system panel: returns helpers X(u), Y(v) for u,v in 0..1 style plotting.
export function plot(x0, y0, w, h) {
  return { x0, y0, w, h, X: (u) => x0 + u * w, Y: (v) => y0 - v * h };
}

// A white panel containing a bold heading and text lines.
export function textPanel(x, y, w, head, ls, { size = 17, fill = '#fff' } = {}) {
  const lh = size * 1.55;
  const h = (ls.length + 1) * lh + 22;
  return {
    svg: panel(x, y, w, h, fill, C.panelEdge) + t(x + 20, y + 14 + lh * 0.9, head, { size, weight: 700 }) +
      ls.map((s, i) => t(x + 20, y + 14 + lh * (i + 1.9), s, { size, weight: 400 })).join(''),
    height: h,
  };
}

// Text with a background-coloured halo so it stays legible over dashed guide lines.
export const halo = (x, y, s, { size = 15, weight = 700, fill = C.ink, anchor = 'start' } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" stroke="${C.bg}" stroke-width="6" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
