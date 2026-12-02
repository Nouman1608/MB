// Shared helpers for the Cambridge A Level Geography 9696 revision-notes figures.
import { C, svg, panel, t } from './style.mjs';
import { line, dot, rect, dash } from './shapes.mjs';

export { C, svg, panel, t, line, dot, rect, dash };

export const esc = (s) => String(s).replace(/&(?!amp;|lt;|gt;|#)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const tx = (x, y, s, o = {}) => t(x, y, esc(s), o);

// Word-wrap to a pixel width (approximate glyph width 0.56 * size).
export function wrap(s, px, size = 17) {
  const n = Math.max(4, Math.floor(px / (size * 0.5)));
  const out = [];
  for (const para of String(s).split('\n')) {
    let cur = '';
    for (const w of para.split(' ')) {
      if (cur && (cur + ' ' + w).length > n) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
    }
    out.push(cur);
  }
  return out;
}

export const lines = (x, y, arr, o = {}, lh) => arr.map((s, i) => tx(x, y + i * (lh || (o.size || 17) * 1.3), s, o)).join('');

// Text block, wrapped to width px, centred or left. Returns { svg, h }.
export function para(x, y, s, px, o = {}) {
  const size = o.size || 17;
  const lh = o.lh || size * 1.3;
  const ls = wrap(s, px, size);
  return { svg: lines(x, y, ls, o, lh), h: ls.length * lh, n: ls.length };
}

// Rounded box with bold title and wrapped body lines. Returns { svg, h }. Pass h to force a height.
export function card(x, y, w, title, body = [], o = {}) {
  const size = o.size || 16, tsize = o.tsize || 18, lh = size * 1.32;
  const fill = o.fill || '#ffffff', edge = o.edge || C.panelEdge, pad = 14;
  const innerW = w - 2 * pad;
  let yy = y + pad + tsize;
  let s = '';
  const tlines = title ? wrap(title, innerW, tsize + 1) : [];
  const parts = [];
  tlines.forEach((l) => { parts.push(tx(x + pad, yy, l, { size: tsize, weight: 700, fill: o.tfill || C.ink })); yy += tsize * 1.28; });
  if (tlines.length) yy += 3;
  body.forEach((b) => {
    const [txt, bo = {}] = Array.isArray(b) ? b : [b];
    const ls = wrap(txt, innerW, bo.size || size);
    ls.forEach((l) => { parts.push(tx(x + pad, yy, l, { size, ...bo })); yy += (bo.size || size) * 1.32; });
    yy += 3;
  });
  const h = o.h || Math.ceil(yy - y + pad - 6);
  s = rect(x, y, w, h, fill, edge, o.sw || 2.5, 12) + parts.join('');
  return { svg: s, h };
}

// Arrow with arrowhead marker (uses markers defined by style.svg).
export const arr = (x1, y1, x2, y2, o = {}) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.color || C.ink}" stroke-width="${o.w || 3.5}" marker-end="url(#${o.marker || 'ah'})"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;

export const parr = (d, o = {}) =>
  `<path d="${d}" fill="none" stroke="${o.color || C.ink}" stroke-width="${o.w || 3.5}" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#${o.marker || 'ah'})"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;

// Bottom caption line inside the figure.
export const foot = (w, y, s, size = 15) => t(w / 2, y, esc(s), { size, anchor: 'middle', fill: C.muted });

export const FILLS = {
  teal: [C.tealLight, C.tealDark], cream: [C.cream, C.olive], blue: ['#dfe9f6', C.blue], rust: ['#f3d9c8', C.rust], white: ['#ffffff', C.panelEdge],
};

// Timeline: events [{ x, date, text, fill, edge, side:'up'|'down' }] along an axis at y=ay. Cards are w px wide.
export function timeline(evs, { ay = 300, w = 200, gap = 34, x1 = 40, x2 = 860 } = {}) {
  const o = [line(x1, ay, x2, ay, C.ink, 4)];
  evs.forEach((e) => {
    const bx = Math.min(Math.max(e.x - w / 2, 30), 870 - w);
    const m = card(bx, 0, w, e.date, [[e.text, { size: 15 }]], { fill: e.fill, edge: e.edge, tfill: e.edge, size: 15, tsize: 18 });
    const by = e.side === 'up' ? ay - gap - m.h : ay + gap;
    const c = card(bx, by, w, e.date, [[e.text, { size: 15 }]], { fill: e.fill, edge: e.edge, tfill: e.edge, size: 15, tsize: 18 });
    o.push(line(e.x, e.side === 'up' ? by + c.h : ay + 8, e.x, e.side === 'up' ? ay - 8 : by, e.edge, 3));
    o.push(c.svg, dot(e.x, ay, e.edge, 10));
  });
  return o.join('');
}
