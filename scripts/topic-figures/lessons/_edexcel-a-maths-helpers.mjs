// Shared helpers for the Edexcel International A Level Mathematics (YMA01) figures.
import { C, svg, panel, t, arrow } from '../style.mjs';
import { dash, line, dot, rect } from '../shapes.mjs';
export { C, svg, panel, t, arrow, dash, line, dot, rect };

export const W = 900;
export const eq = (a, b, msg = '') => { if (Math.abs(a - b) > 1e-9) throw new Error(`assert failed ${a} != ${b} ${msg}`); };
export const ok = (c, msg = '') => { if (!c) throw new Error('assert failed ' + msg); };

// A figure's svg: pass the body and its content height; integer height is enforced.
export const fig = (h, title, body, subtitle) => svg(W, Math.ceil(h), title, body, subtitle);

// A curve y=f(x) mapped through X, Y.
export const curve = (f, a, b, X, Y, col, { step = 0.02, w = 4, dashed = '' } = {}) => {
  let d = '';
  for (let x = a; x <= b + 1e-9; x += step) d += (d ? 'L' : 'M') + X(x).toFixed(1) + ',' + Y(f(x)).toFixed(1);
  return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"${dashed ? ` stroke-dasharray="${dashed}"` : ''}/>`;
};

let clipN = 0;
export const clip = (x, y, w, h, inner) => {
  const id = 'c' + (clipN++);
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
};

// Polyline through [[x,y],...] in pixel coordinates.
export const poly = (pts, col, w = 4, fill = 'none') =>
  `<path d="M${pts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L')}${fill !== 'none' ? 'Z' : ''}" fill="${fill}" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;

// Small tick on x axis with label below / y axis with label left.
export const xtick = (X, y0, v, lab, o = {}) =>
  line(X(v), y0 - 6, X(v), y0 + 6, C.ink, 2) + t(X(v), y0 + 28, lab ?? String(v), { size: 16, anchor: 'middle', ...o });
export const ytick = (Y, x0, v, lab, o = {}) =>
  line(x0 - 6, Y(v), x0 + 6, Y(v), C.ink, 2) + t(x0 - 12, Y(v) + 6, lab ?? String(v), { size: 16, anchor: 'end', ...o });

// Key row: [[colour, label], ...] laid out left to right starting at x, baseline y.
export function key(x, y, items, { size = 16, gap = 36 } = {}) {
  let s = '';
  let cx = x;
  for (const [col, lab] of items) {
    s += rect(cx, y - 14, 20, 20, col, C.ink, 2, 4);
    s += t(cx + 28, y + 3, lab, { size });
    cx += 28 + lab.length * size * 0.56 + gap;
  }
  return s;
}

// Graph vertex: circle with a label inside.
export const vtx = (x, y, lab, { fill = C.cream, r = 24, size = 22 } = {}) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${C.ink}" stroke-width="3"/>` + t(x, y + size * 0.36, lab, { size, weight: 700, anchor: 'middle' });

// Text with a white halo so it stays legible over lines.
export const halo = (x, y, s, o = {}) =>
  `<text x="${x}" y="${y}" font-size="${o.size || 18}" font-weight="${o.weight || 400}" fill="${o.fill || C.ink}" text-anchor="${o.anchor || 'start'}" stroke="#ffffff" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${s}</text>`;

// Edge between circle centres, shortened by r at both ends.
export function edge(p, q, { r = 24, col = C.ink, w = 3, dashed = '' } = {}) {
  const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy);
  const a = [p[0] + (dx * r) / L, p[1] + (dy * r) / L], b = [q[0] - (dx * r) / L, q[1] - (dy * r) / L];
  return `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dashed ? ` stroke-dasharray="${dashed}"` : ''}/>`;
}

// Legible superscript inside a <text>: sup('−2') after 'm s'.
export const sup = (s, size = 0.78) => `<tspan dy="-0.42em" font-size="${size}em">${s}</tspan><tspan dy="0.42em">&#8203;</tspan>`;
export const sub = (s, size = 0.78) => `<tspan dy="0.28em" font-size="${size}em">${s}</tspan><tspan dy="-0.28em">&#8203;</tspan>`;

// Powers: pw('x^2 + y^(−1/2)') -> text with legible superscripts.
export const pw = (s) => s.replace(/\^\(([^)]*)\)/g, (m, a) => sup(a)).replace(/\^(−?[0-9a-z]+)/g, (m, a) => sup(a));
