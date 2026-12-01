// Shared drawing helpers for the OxfordAQA IGCSE Computer Science (9210) figures. House style from style.mjs only.
import { C, svg, panel, t, arrow, path } from './style.mjs';

export { C, svg, panel, arrow, path };
export const X = (s) => String(s).replace(/&(?!amp;|lt;|gt;|#\d+;)/g, '&amp;').replace(/</g, '&lt;');
export const T = (x, y, s, o = {}) => t(x, y, X(s), o);
const MONO = "Inter, 'DejaVu Sans', Arial, sans-serif";
export const code = (x, y, s, o = {}) =>
  `<text x="${x}" y="${y}" font-family="${MONO}" font-size="${o.size || 18}" font-weight="${o.weight || 400}" fill="${o.fill || C.ink}" text-anchor="${o.anchor || 'start'}" xml:space="preserve">${X(s)}</text>`;

export const box = (x, y, w, h, o = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 12}" fill="${o.fill || '#ffffff'}" stroke="${o.edge || C.panelEdge}" stroke-width="${o.sw || 2.5}"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>`;

// Centred text lines inside a box region (cx, cy = centre). lines: strings or [string, opts]
export function ctext(cx, cy, lines, o = {}) {
  const size = o.size || 18, lh = o.lh || Math.round(size * 1.3);
  const y0 = cy - ((lines.length - 1) * lh) / 2 + size * 0.35;
  return lines.map((l, i) => {
    const [s, lo = {}] = Array.isArray(l) ? l : [l];
    return T(cx, y0 + i * lh, s, { size, anchor: 'middle', weight: o.weight || 400, fill: o.tfill || C.ink, ...lo });
  }).join('');
}

// A labelled box: fill, edge, centred lines
export const lbox = (x, y, w, h, lines, o = {}) => box(x, y, w, h, o) + ctext(x + w / 2, y + h / 2, lines, o);

// Row of bit cells. bits like '0010 1000' (spaces make a small gap). Returns {s, w}.
export function bitRow(x, y, bits, o = {}) {
  const cw = o.cw || 44, ch = o.ch || 48, gap = o.gap ?? 14, size = o.size || 24;
  let s = '', cx = x, bi = 0;
  for (const ch1 of bits) {
    if (ch1 === ' ') { cx += gap; continue; }
    const on = ch1 === '1';
    const fill = o.hl?.includes(bi) ? (o.hlFill || C.tealLight) : (on ? (o.onFill || C.cream) : '#ffffff');
    bi++;
    s += `<rect x="${cx}" y="${y}" width="${cw}" height="${ch}" rx="6" fill="${fill}" stroke="${o.edge || C.ink}" stroke-width="2"/>`;
    s += code(cx + cw / 2, y + ch / 2 + size * 0.34, ch1, { size, weight: 700, anchor: 'middle' });
    cx += cw;
  }
  return { s, w: cx - x };
}
export const bitW = (bits, cw = 44, gap = 14) => [...bits].reduce((a, c) => a + (c === ' ' ? gap : cw), 0);

// Simple table: cols = [{w, head, align}], rows = [[cell,...]] ; cell may be [text,{fill,weight,mono}]
export function table(x, y, cols, rows, o = {}) {
  const size = o.size || 17, rh = o.rowH || 40, hh = o.headH || 44;
  const W = cols.reduce((a, c) => a + c.w, 0);
  let s = `<rect x="${x}" y="${y}" width="${W}" height="${hh}" rx="10" fill="${C.ink}"/>`;
  let cx = x;
  cols.forEach((c) => {
    const al = c.align || 'middle';
    s += T(al === 'middle' ? cx + c.w / 2 : cx + 14, y + hh / 2 + 6, c.head, { size: o.hsize || 17, weight: 700, fill: '#ffffff', anchor: al === 'middle' ? 'middle' : 'start' });
    cx += c.w;
  });
  let cy = y + hh;
  rows.forEach((r, ri) => {
    s += `<rect x="${x}" y="${cy}" width="${W}" height="${rh}" fill="${o.rowFill?.[ri] || (ri % 2 ? C.panel : '#f8faf9')}" stroke="${C.panelEdge}" stroke-width="2"/>`;
    let ccx = x;
    r.forEach((cell, ci) => {
      const [txt, co = {}] = Array.isArray(cell) ? cell : [cell];
      const c = cols[ci], al = c.align || 'middle';
      const tx = al === 'middle' ? ccx + c.w / 2 : ccx + 14;
      if (co.fill) s += `<rect x="${ccx + 4}" y="${cy + 4}" width="${c.w - 8}" height="${rh - 8}" rx="6" fill="${co.fill}"/>`;
      s += (co.mono || c.mono ? code : T)(tx, cy + rh / 2 + size * 0.35, txt, { size: co.size || size, weight: co.weight || (ci === 0 && o.boldFirst ? 700 : 400), fill: co.color || C.ink, anchor: al === 'middle' ? 'middle' : 'start' });
      if (ci > 0) s += `<line x1="${ccx}" y1="${cy}" x2="${ccx}" y2="${cy + rh}" stroke="${C.panelEdge}" stroke-width="2"/>`;
      ccx += c.w;
    });
    cy += rh;
  });
  return { s, h: cy - y, w: W };
}

export const chipbox = (x, y, w, h, label, o = {}) => lbox(x, y, w, h, Array.isArray(label) ? label : [label], { fill: o.fill || C.cream, edge: o.edge || C.olive, size: o.size || 17, weight: o.weight || 700, ...o });
export const elbow = (pts, o = {}) =>
  path('M' + pts.map((p) => p.join(',')).join(' L'), { stroke: o.color || C.ink, w: o.w ?? 3.5, extra: `marker-end="url(#${o.marker || 'ah'})"` + (o.dash ? ' stroke-dasharray="7 7"' : '') });
export const plainline = (x1, y1, x2, y2, col = C.ink, w = 3, dashed = false) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dashed ? ' stroke-dasharray="7 7"' : ''}/>`;
export const circ = (cx, cy, r, fill = C.cream, edge = C.olive, sw = 2.5) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${edge}" stroke-width="${sw}"/>`;

// Flowchart helpers
export const diamond = (cx, cy, w, h, lines, o = {}) =>
  `<path d="M${cx},${cy - h / 2} L${cx + w / 2},${cy} L${cx},${cy + h / 2} L${cx - w / 2},${cy} Z" fill="${o.fill || C.tealLight}" stroke="${o.edge || C.tealDark}" stroke-width="2.5" stroke-linejoin="round"/>` +
  ctext(cx, cy, lines, { size: o.size || 16, weight: o.weight || 700 });
export const proc = (cx, cy, w, h, lines, o = {}) => lbox(cx - w / 2, cy - h / 2, w, h, lines, { fill: o.fill || '#ffffff', edge: o.edge || C.ink, size: o.size || 16, weight: o.weight || 700, rx: o.rx ?? 10, ...(o.tfill ? { tfill: o.tfill } : {}) });
export const pill = (cx, cy, w, h, lines, o = {}) => lbox(cx - w / 2, cy - h / 2, w, h, lines, { fill: o.fill || C.cream, edge: o.edge || C.olive, size: o.size || 16, weight: 700, rx: h / 2 });
// Line with arrowheads at both ends
export const dbl = (x1, y1, x2, y2, o = {}) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.color || C.ink}" stroke-width="${o.w || 3.5}" marker-start="url(#${o.marker || 'ah'})" marker-end="url(#${o.marker || 'ah'})"/>`;
