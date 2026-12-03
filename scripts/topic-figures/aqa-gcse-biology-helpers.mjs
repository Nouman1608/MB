// Layout helpers for the AQA GCSE Biology (8461) revision-notes figures: wrapped text, card stacks, rows of cards and grids.
import { C, svg, t } from './style.mjs';

const CW = 0.6; // average glyph width as a fraction of font size (conservative so wrapped text never overflows)

export function wrap(s, w, size) {
  const max = Math.max(4, Math.floor(w / (size * CW)));
  const out = [];
  let cur = '';
  for (const word of String(s).split(' ')) {
    const plain = (cur ? cur + ' ' : '') + word;
    if (plain.replace(/<[^>]+>/g, '').length > max && cur) { out.push(cur); cur = word; } else cur = plain;
  }
  if (cur) out.push(cur);
  return out;
}

const arr = (b) => (Array.isArray(b) ? b : b == null ? [] : [b]);

// A rounded card: bold heading (optional) then wrapped body lines. Returns {svg, h}.
export function card(x, y, w, { head, body, fill = '#ffffff', edge = C.panelEdge, size = 18, headFill = C.ink, minH = 0, align = 'center', h: fixedH }) {
  const lh = Math.round(size * 1.35);
  const pad = 14;
  const hl = head ? wrap(head, w - 2 * pad, size + 1) : [];
  const bl = arr(body).flatMap((p) => wrap(p, w - 2 * pad, size));
  const n = hl.length + bl.length;
  const h = Math.round(Math.max(minH, fixedH || 0, n * lh + 2 * pad - (lh - size) + 2));
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${edge}" stroke-width="2.5"/>`;
  const total = n * lh;
  let ty = y + (h - total) / 2 + size * 1.0;
  const tx = align === 'center' ? x + w / 2 : x + pad;
  const anchor = align === 'center' ? 'middle' : 'start';
  for (const l of hl) { s += t(tx, Math.round(ty), l, { size: size + 1, weight: 700, anchor, fill: headFill }); ty += lh; }
  for (const l of bl) { s += t(tx, Math.round(ty), l, { size, anchor }); ty += lh; }
  return { svg: s, h };
}

const down = (x, y1, y2, label) =>
  `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>` +
  (label ? t(x + 16, Math.round((y1 + y2) / 2 + 6), label, { size: 16, fill: C.muted, italic: true }) : '');

// Vertical chain of cards joined by down arrows. steps: [{head, body, fill, label}] (label sits beside the arrow into that step).
export function stack(title, sub, steps, { W = 900, boxW = 720, gap = 44, size = 18, top } = {}) {
  let y = top ?? (sub ? 124 : 96);
  const x = Math.round((W - boxW) / 2);
  let body = '';
  steps.forEach((s, i) => {
    if (i > 0) { body += down(W / 2, y - gap + 4, y - 4, s.label); }
    const c = card(x, y, boxW, { size, ...s });
    body += c.svg;
    y += c.h + gap;
  });
  const H = Math.round(y - gap + 30);
  return svg(W, H, title, body, sub);
}

// One row of cards joined by right arrows. items: [{head, body, fill}]
export function hflow(title, sub, items, { W = 960, size = 17, gap = 40, foot = [], arrows = true } = {}) {
  const n = items.length;
  const bw = Math.floor((W - 60 - gap * (n - 1)) / n);
  const top = sub ? 124 : 96;
  const cs = items.map((it) => card(0, 0, bw, { size, ...it }));
  const h = Math.max(...cs.map((c) => c.h));
  let body = '';
  items.forEach((it, i) => {
    const x = 30 + i * (bw + gap);
    body += card(x, top, bw, { size, ...it, h }).svg;
    if (arrows && i < n - 1) body += `<line x1="${x + bw + 4}" y1="${top + h / 2}" x2="${x + bw + gap - 4}" y2="${top + h / 2}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`;
  });
  let y = top + h + 36;
  for (const f of foot) {
    const c = card(30, y, W - 60, { size, align: 'left', ...(typeof f === 'string' ? { body: f } : f) });
    body += c.svg; y += c.h + 18;
  }
  return svg(W, Math.round(y - (foot.length ? 18 : 36) + 30), title, body, sub);
}

// Table drawn as a grid. headers: [..]; rows: [[..]]; widths: column widths summing to <= W-60. First column bold.
export function grid(title, sub, headers, rows, widths, { W = 900, size = 17, firstBold = true, headFill = C.teal } = {}) {
  const lh = Math.round(size * 1.35), pad = 12;
  const x0 = Math.round((W - widths.reduce((a, b) => a + b, 0)) / 2);
  let y = sub ? 124 : 96;
  let body = '';
  const draw = (cells, fill, bold, isHead) => {
    const lines = cells.map((c, i) => wrap(c, widths[i] - 2 * pad, size));
    const h = Math.round(Math.max(...lines.map((l) => l.length)) * lh + 2 * pad - (lh - size) + 2);
    let x = x0;
    cells.forEach((c, i) => {
      body += `<rect x="${x}" y="${y}" width="${widths[i]}" height="${h}" fill="${fill}" stroke="${C.panelEdge}" stroke-width="2"/>`;
      lines[i].forEach((l, k) => { body += t(x + pad, Math.round(y + pad + size + k * lh - 2), l, { size, weight: isHead || (bold && i === 0) ? 700 : 400 }); });
      x += widths[i];
    });
    y += h;
  };
  draw(headers, headFill, true, true);
  rows.forEach((r, i) => draw(r, i % 2 ? '#f3f8f7' : '#ffffff', firstBold, false));
  return svg(W, Math.round(y + 30), title, body, sub);
}

// Several labelled rows, each a left label card followed by a chain of cards joined by right arrows.
// rows: [{label, steps:[string|{head,body,fill}], fill}]
export function chains(title, sub, rows, { W = 1000, labelW = 230, size = 17, gap = 34, rowGap = 22 } = {}) {
  let y = sub ? 124 : 96;
  let body = '';
  for (const r of rows) {
    const n = r.steps.length;
    const bw = Math.floor((W - 60 - labelW - 24 - gap * n) / n);
    const items = r.steps.map((s) => (typeof s === 'string' ? { body: s } : s));
    const hs = items.map((it) => card(0, 0, bw, { size, ...it }).h);
    const h = Math.max(...hs, card(0, 0, labelW, { size, head: r.label }).h);
    body += card(30, y, labelW, { size, head: r.label, fill: r.fill || C.teal, h }).svg;
    items.forEach((it, i) => {
      const x = 30 + labelW + 24 + gap + i * (bw + gap) - gap;
      const xx = i === 0 ? 30 + labelW + 24 : x + gap;
      const bx = i === 0 ? 30 + labelW + 24 : 30 + labelW + 24 + i * (bw + gap);
      body += card(bx, y, bw, { size, ...it, h }).svg;
      const ax = bx - gap;
      body += `<line x1="${ax + 4}" y1="${y + h / 2}" x2="${bx - 4}" y2="${y + h / 2}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`;
    });
    y += h + rowGap;
  }
  return svg(W, Math.round(y - rowGap + 30), title, body, sub);
}

// Side-by-side vertical chains. columns: [{head, fill, steps:[string|{head,body,fill}]}]
export function cols(title, sub, columns, { W = 960, size = 17, gap = 36, colGap = 40 } = {}) {
  const n = columns.length;
  const cw = Math.floor((W - 60 - colGap * (n - 1)) / n);
  let maxY = 0, body = '';
  columns.forEach((c, k) => {
    const x = 30 + k * (cw + colGap);
    let y = sub ? 124 : 96;
    const hd = card(x, y, cw, { size: size + 1, head: c.head, fill: c.fill || C.teal });
    body += hd.svg; y += hd.h + gap;
    c.steps.forEach((s, i) => {
      const it = typeof s === 'string' ? { head: s } : s;
      body += `<line x1="${x + cw / 2}" y1="${y - gap + 4}" x2="${x + cw / 2}" y2="${y - 4}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`;
      const cd = card(x, y, cw, { size, ...it });
      body += cd.svg; y += cd.h + gap;
    });
    maxY = Math.max(maxY, y - gap);
  });
  return svg(W, Math.round(maxY + 30), title, body, sub);
}
