// Shared drawing helpers for the Cambridge O Level Computer Science (2210) figures.
import { C, svg, panel } from '../style.mjs';
import { tx, para, pill, rect, harrow, varrow, line, wrap, LH, esc } from './_o-level-commerce-rg-helpers.mjs';

export { C, svg, panel, tx, para, pill, rect, harrow, varrow, line, wrap, LH, esc };

// Straight arrow with optional arrow at the start as well as the end.
export const dline = (x1, y1, x2, y2, { color = C.ink, w = 3.5, marker = 'ah', both = false, dash = '' } = {}) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" marker-end="url(#${marker})"${both ? ` marker-start="url(#${marker})"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;

// Arrow along a list of [x, y] points (elbow connector), arrow head at the last point.
export const elbow = (pts, { color = C.ink, w = 3.5, marker = 'ah', dash = '' } = {}) =>
  `<path d="M${pts.map((p) => p.join(',')).join(' L')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" marker-end="url(#${marker})"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;

// Diamond decision shape with centred label lines.
export const diamond = (cx, cy, w, h, label, { fill = C.cream, edge = C.olive, size = 16 } = {}) => {
  const ls = Array.isArray(label) ? label : [label];
  const lh = LH(size);
  const y0 = cy - ((ls.length - 1) * lh) / 2 + size * 0.35;
  return `<path d="M${cx},${cy - h / 2} L${cx + w / 2},${cy} L${cx},${cy + h / 2} L${cx - w / 2},${cy} Z" fill="${fill}" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round"/>` +
    ls.map((l, i) => tx(cx, y0 + i * lh, l, { size, weight: 700, anchor: 'middle' })).join('');
};

// Text panel: wrapped paragraph(s) inside a white panel; returns { svg, height }.
export const textPanel = (x, y, w, paras, { size = 17, fill = '#ffffff', edge = C.panelEdge, pad = 18, gap = 6 } = {}) => {
  let out = '';
  let cy = y + pad + size;
  for (const p of paras) {
    const [txt, o = {}] = Array.isArray(p) ? p : [p];
    const lines = wrap(txt, w - 2 * pad, o.size || size);
    lines.forEach((l, i) => { out += tx(x + pad, cy + i * LH(o.size || size), l, { size, ...o }); });
    cy += lines.length * LH(o.size || size) + gap;
  }
  const h = Math.ceil(cy - gap - y - size + pad + size * 0.4);
  return { svg: panel(x, y, w, h, fill, edge) + out, height: h };
};
