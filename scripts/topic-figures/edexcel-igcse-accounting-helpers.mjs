// Shared drawing helpers for the Edexcel IGCSE Accounting (4AC1) figures: width-checked text, grid tables, T-accounts, cards.
import { C, panel, t } from './style.mjs';
import { rect } from './shapes.mjs';

const plain = (s) => String(s).replace(/&amp;/g, '&');
// Conservative width estimate (DejaVu Sans is the fallback font when Inter is missing).
export const textW = (s, size, weight = 400) => plain(s).length * size * (weight >= 600 ? 0.58 : 0.52);

// Text that throws if it would overflow maxW.
export function ft(x, y, s, maxW, o = {}) {
  const size = o.size || 18;
  if (maxW && textW(s, size, o.weight || 400) > maxW) console.warn(`WARN overflow ${Math.round(textW(s, size, o.weight || 400))}>${maxW}: ${s}`);
  return t(x, y, s, o);
}

// A coloured card with a heading band. Returns svg string.
export function card(x, y, w, h, head, fill, edge, { size = 20 } = {}) {
  return rect(x, y, w, h, fill, edge, 3.5, 16) + ft(x + w / 2, y + 38, head, w - 24, { size, weight: 700, anchor: 'middle', fill: edge });
}

// Grid table. cols: [{w, align}], rows: array of arrays of strings; first row is header when head=true.
export function table(x, y, cols, rows, { size = 17, rowH = 40, headFill = '#dce9e7', headInk = '#2e6b62', zebra = true, boldFirstCol = false, rowFills = {}, headH = rowH } = {}) {
  const o = [];
  const totalW = cols.reduce((a, c) => a + c.w, 0);
  rows.forEach((r, ri) => {
    const rh = ri === 0 ? headH : rowH; const ry = y + (ri === 0 ? 0 : headH + (ri - 1) * rowH);
    const fill = ri === 0 ? headFill : (rowFills[ri] || (zebra && ri % 2 === 0 ? '#f4f6f6' : '#ffffff'));
    o.push(`<rect x="${x}" y="${ry}" width="${totalW}" height="${rh}" fill="${fill}" stroke="#c9d6d4" stroke-width="2"/>`);
    let cx = x;
    r.forEach((cell, ci) => {
      const c = cols[ci];
      const bold = ri === 0 || (boldFirstCol && ci === 0);
      const al = c.align || 'start';
      const tx = al === 'middle' ? cx + c.w / 2 : al === 'end' ? cx + c.w - 12 : cx + 12;
      const lines = Array.isArray(cell) ? cell : [cell];
      const lh = size * 1.25;
      const y0 = ry + rh / 2 + size * 0.35 - ((lines.length - 1) * lh) / 2;
      lines.forEach((ln, li) => o.push(ft(tx, y0 + li * lh, ln, c.w - 20, { size, weight: bold ? 700 : 400, anchor: al, fill: ri === 0 ? headInk : C.ink })));
      cx += c.w;
    });
  });
  return { svg: o.join(''), height: headH + (rows.length - 1) * rowH, width: totalW };
}

// T-account. left/right: arrays of [label, amount]; totals string shown on both sides.
export function tAccount(x, y, w, title, left, right, total, { size = 17, rowH = 34, cdIndexL = -1, cdIndexR = -1, hi = C.cream } = {}) {
  const o = [];
  const half = w / 2;
  const n = Math.max(left.length, right.length);
  const bodyH = n * rowH + 12;
  o.push(ft(x + w / 2, y + 26, title, w - 20, { size: 21, weight: 700, anchor: 'middle' }));
  o.push(`<line x1="${x}" y1="${y + 40}" x2="${x + w}" y2="${y + 40}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<line x1="${x + half}" y1="${y + 40}" x2="${x + half}" y2="${y + 40 + bodyH + rowH + 8}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(ft(x + 12, y + 60, 'Debit', 0, { size: 14, weight: 700, fill: C.muted }));
  o.push(ft(x + half + 12, y + 60, 'Credit', 0, { size: 14, weight: 700, fill: C.muted }));
  const side = (items, sx, hiIdx) => items.forEach(([lab, amt], i) => {
    const ry = y + 84 + i * rowH;
    if (i === hiIdx) o.push(`<rect x="${sx + 4}" y="${ry - size - 2}" width="${half - 8}" height="${rowH - 2}" fill="${hi}" rx="6"/>`);
    o.push(ft(sx + 12, ry, lab, half - 100, { size }));
    o.push(ft(sx + half - 12, ry, amt, 0, { size, weight: 700, anchor: 'end' }));
  });
  side(left, x, cdIndexL);
  side(right, x + half, cdIndexR);
  const ty = y + 84 + n * rowH + 6;
  o.push(`<line x1="${x}" y1="${ty - 20}" x2="${x + w}" y2="${ty - 20}" stroke="${C.ink}" stroke-width="2"/>`);
  o.push(ft(x + half - 12, ty + 6, total, 0, { size, weight: 700, anchor: 'end' }));
  o.push(ft(x + w - 12, ty + 6, total, 0, { size, weight: 700, anchor: 'end' }));
  o.push(`<line x1="${x}" y1="${ty + 14}" x2="${x + w}" y2="${ty + 14}" stroke="${C.ink}" stroke-width="2"/>`);
  return { svg: o.join(''), height: ty + 14 - y };
}

export { C, panel, t, rect };

// Greedy word wrap to at most n characters per line.
export const wrap = (s, n) => s.split(' ').reduce((a, w) => { const l = a[a.length - 1]; if (l !== undefined && (l + ' ' + w).length <= n) a[a.length - 1] = l + ' ' + w; else a.push(w); return a; }, []);
