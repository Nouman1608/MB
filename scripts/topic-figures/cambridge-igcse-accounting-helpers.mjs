// Shared drawing helpers for the Cambridge IGCSE Accounting (0452) revision-notes figures:
// auto-wrapping grid tables, text boxes, step flows and money lines. All text is escaped here.
import { C, panel, t, svg } from './style.mjs';
import { rect } from './shapes.mjs';

export const W = 900;
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const CWN = 0.52, CWB = 0.58;
export const fit = (w, size, bold = false) => Math.max(4, Math.floor(w / (size * (bold ? CWB : CWN))));
export const lines = (s, w, size, bold = false) => {
  const n = fit(w, size, bold);
  return String(s).split(' ').reduce((a, wd) => {
    const l = a[a.length - 1];
    if (l !== undefined && (l + ' ' + wd).length <= n) a[a.length - 1] = l + ' ' + wd; else a.push(wd);
    return a;
  }, []);
};
export const tx = (x, y, s, o = {}) => t(x, y, esc(s), o);

// Grid table. cols: [{w, align:'start'|'middle'|'end', bold}], rows[0] is the header.
// opts: size, pad, headFill, fills: {ri: color}, cellFill: (ri,ci)=>color|undefined, firstBold
export function grid(x, y, cols, rows, o = {}) {
  const size = o.size || 16, lh = Math.round(size * 1.3), pad = o.pad ?? 9;
  const out = []; let cy = y;
  const totalW = cols.reduce((a, c) => a + c.w, 0);
  rows.forEach((r, ri) => {
    const head = ri === 0;
    const cells = r.map((cell, ci) => lines(cell, cols[ci].w - 22, size, head || cols[ci].bold || (o.firstBold && ci === 0)));
    const n = Math.max(...cells.map((c) => c.length));
    const rh = Math.max(n * lh + pad * 2, o.minRow || 0);
    let cx = x;
    r.forEach((cell, ci) => {
      const c = cols[ci];
      const fill = head ? (o.headFill || '#dce9e7') : (o.cellFill && o.cellFill(ri, ci)) || (o.fills && o.fills[ri]) || (ri % 2 === 0 ? '#f4f6f6' : '#ffffff');
      out.push(`<rect x="${cx}" y="${cy}" width="${c.w}" height="${rh}" fill="${fill}" stroke="#c9d6d4" stroke-width="2"/>`);
      const al = c.align || 'start';
      const tx0 = al === 'middle' ? cx + c.w / 2 : al === 'end' ? cx + c.w - 11 : cx + 11;
      const bold = head || c.bold || (o.firstBold && ci === 0);
      const y0 = cy + rh / 2 + size * 0.35 - ((cells[ci].length - 1) * lh) / 2;
      cells[ci].forEach((ln, li) => out.push(tx(tx0, y0 + li * lh, ln, { size, weight: bold ? 700 : 400, anchor: al, fill: head ? C.tealDark : C.ink })));
      cx += c.w;
    });
    cy += rh;
  });
  return { svg: out.join(''), h: cy - y, w: totalW };
}

// Text box with a bold heading and wrapped body lines (array of strings; items may be [text,{weight,fill}]).
export function box(x, y, w, head, body, o = {}) {
  const size = o.size || 16, lh = Math.round(size * 1.4);
  const fill = o.fill || '#ffffff', edge = o.edge || C.panelEdge;
  const rows = [];
  body.forEach((b) => {
    const [s, op = {}] = Array.isArray(b) ? b : [b];
    lines(s, w - 36, size, op.weight >= 600).forEach((ln, i) => rows.push([ln, op, i]));
  });
  const headRows = head ? lines(head, w - 36, size + 2, true) : [];
  const h = 18 + headRows.length * (lh + 2) + rows.length * lh + 14;
  const out = [panel(x, y, w, h, fill, edge)];
  let cy = y + 14 + size;
  headRows.forEach((ln) => { out.push(tx(x + 18, cy, ln, { size: size + 2, weight: 700, fill: o.headFill || C.tealDark })); cy += lh + 2; });
  rows.forEach(([ln, op]) => { out.push(tx(x + 18, cy, ln, { size, ...op })); cy += lh; });
  return { svg: out.join(''), h };
}

// Vertical steps: items [{label, text, val}] drawn as boxes joined by arrows. Returns svg and height.
export function steps(x, y, w, items, o = {}) {
  const size = o.size || 16, lh = Math.round(size * 1.35), out = []; let cy = y;
  items.forEach((it, i) => {
    const bodyL = it.text ? lines(it.text, w - 40 - (it.val ? 150 : 0), size) : [];
    const h = Math.max(48, 16 + lh + bodyL.length * lh + 6);
    out.push(rect(x, cy, w, h, it.fill || '#ffffff', it.edge || C.tealDark, 3, 10));
    out.push(tx(x + 16, cy + 14 + size, it.label, { size, weight: 700, fill: it.edge || C.tealDark }));
    bodyL.forEach((ln, j) => out.push(tx(x + 16, cy + 14 + size + (j + 1) * lh, ln, { size })));
    if (it.val) out.push(tx(x + w - 16, cy + h / 2 + size * 0.35, it.val, { size: size + 3, weight: 700, anchor: 'end' }));
    cy += h;
    if (i < items.length - 1) {
      out.push(`<line x1="${x + w / 2}" y1="${cy}" x2="${x + w / 2}" y2="${cy + 22}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
      cy += 22;
    }
  });
  return { svg: out.join(''), h: cy - y };
}

// Row of boxes joined by arrows. items [{head, text}] ; returns svg/h.
export function hflow(x, y, totalW, items, o = {}) {
  const size = o.size || 16, lh = Math.round(size * 1.35), gap = 30;
  const bw = Math.floor((totalW - gap * (items.length - 1)) / items.length);
  const bl = items.map((it) => it.text ? lines(it.text, bw - 24, size) : []);
  const hl = items.map((it) => lines(it.head, bw - 24, size, true));
  const h = Math.max(...items.map((_, i) => 16 + hl[i].length * lh + bl[i].length * lh + 12));
  const out = [];
  items.forEach((it, i) => {
    const bx = x + i * (bw + gap);
    out.push(rect(bx, y, bw, h, it.fill || '#ffffff', it.edge || C.tealDark, 3, 12));
    hl[i].forEach((ln, j) => out.push(tx(bx + 12, y + 14 + size + j * lh, ln, { size, weight: 700, fill: it.edge || C.tealDark })));
    bl[i].forEach((ln, j) => out.push(tx(bx + 12, y + 14 + size + (hl[i].length + j) * lh, ln, { size })));
    if (i < items.length - 1) out.push(`<line x1="${bx + bw + 3}" y1="${y + h / 2}" x2="${bx + bw + gap - 3}" y2="${y + h / 2}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  });
  return { svg: out.join(''), h };
}

// Small caption/footnote line(s) in muted ink.
export function foot(x, y, w, text, o = {}) {
  const size = o.size || 16, lh = Math.round(size * 1.4);
  const ls = lines(text, w, size, o.weight >= 600);
  return { svg: ls.map((ln, i) => tx(x, y + size + i * lh, ln, { size, fill: o.fill || C.muted, weight: o.weight || 400 })).join(''), h: ls.length * lh + 6 };
}

export { C, panel, t, rect };

// Stacks parts top to bottom and finishes the SVG with an integer height.
export class Fig {
  constructor(title) { this.title = title; this.o = []; this.y = 84; }
  add(r, gap = 22) { this.o.push(r.svg); this.y += r.h + gap; return this; }
  raw(s, h, gap = 0) { this.o.push(s); this.y += h + gap; return this; }
  out(bottom = 8) { return svg(W, Math.ceil(this.y + bottom), this.title, this.o.join('')); }
}
