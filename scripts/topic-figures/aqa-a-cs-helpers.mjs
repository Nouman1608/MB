// Shared helpers for the AQA A Level Computer Science (7517) topic figures.
// Everything printed on a figure is passed in from the revision notes; helpers only draw.
import { C, svg, t, panel } from './style.mjs';
import { cell, ctext, arr, ln, X, W, bitRow, andGate, orGate, xorGate, notGate } from './_cambridge-a-cs-helpers.mjs';

export { C, svg, t, panel, cell, ctext, arr, ln, X, W, bitRow, andGate, orGate, xorGate, notGate };

const CHAR = 0.54; // approximate average glyph width as a fraction of font size

// Break a string into lines no wider than maxPx.
export function wrap(text, maxPx, size) {
  const max = Math.max(4, Math.floor(maxPx / (size * CHAR)));
  const words = String(text).split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    if (!cur) cur = w;
    else if ((cur + ' ' + w).length <= max) cur += ' ' + w;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines;
}

// Table with automatic wrapping and row heights. rows[0] is the header.
// opts: size, aligns ('l'|'c' per column), fills(r,c), bold(r,c), color(r,c), pad
export function tbl(x, y, cols, rows, { size = 17, aligns = [], fills = null, bold = null, color = null, pad = 9, head = true, headFill = C.tealDark } = {}) {
  let s = '';
  let cy = y;
  rows.forEach((row, r) => {
    const cellLines = row.map((txt, c) => (Array.isArray(txt) ? txt : wrap(txt, cols[c] - 2 * pad, size)));
    const n = Math.max(...cellLines.map((l) => l.length));
    const rh = Math.round(n * size * 1.28 + 2 * pad - 2);
    let cx = x;
    row.forEach((_, c) => {
      const isHead = head && r === 0;
      const fill = isHead ? headFill : (fills ? fills(r, c) : (r % 2 ? '#ffffff' : C.tealLight));
      const col = isHead ? '#ffffff' : (color ? color(r, c) || C.ink : C.ink);
      const left = aligns[c] === 'l';
      s += `<rect x="${cx}" y="${cy}" width="${cols[c]}" height="${rh}" fill="${fill}" stroke="${C.panelEdge}" stroke-width="1.5"/>`;
      const weight = isHead || (bold && bold(r, c)) ? 700 : 400;
      const ls = cellLines[c];
      ls.forEach((line, k) => {
        s += t(left ? cx + pad : cx + cols[c] / 2, cy + rh / 2 - ((ls.length - 1) * size * 1.28) / 2 + k * size * 1.28 + size * 0.35, X(line), { size, weight, fill: col, anchor: left ? 'start' : 'middle' });
      });
      cx += cols[c];
    });
    cy += rh;
  });
  return { svg: s, height: cy - y };
}

// A whole-figure table: title, optional subtitle line, table centred, optional footnote lines.
export function tableFig(title, cols, rows, { subtitle = null, foot = [], size = 17, aligns = [], fills = null, bold = null, color = null, top = null } = {}) {
  const total = cols.reduce((a, b) => a + b, 0);
  const x = Math.round((W - total) / 2);
  const y0 = top ?? (subtitle ? 112 : 92);
  const tb = tbl(x, y0, cols, rows, { size, aligns, fills, bold, color });
  let body = (subtitle ? ctext(W / 2, 92, subtitle, { size: 19, fill: C.muted }) : '') + tb.svg;
  let y = y0 + tb.height + 30;
  foot.forEach((f) => {
    const ls = wrap(f, 800, 17);
    body += ctext(W / 2, y, ls, { size: 17, fill: C.muted, lh: 1.3 });
    y += ls.length * 22 + 6;
  });
  return svg(W, Math.round(y + 14), title, body);
}

// Rounded labelled box (head line bold, optional body lines).
export function box(x, y, w, h, head, lines = [], { fill = '#ffffff', edge = C.ink, size = 18, sw = 2.5, headFill = C.ink } = {}) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${edge}" stroke-width="${sw}"/>`;
  const all = [[head, 700, headFill], ...lines.map((l) => [l, 400, C.ink])];
  const total = (all.length - 1) * size * 1.3;
  all.forEach(([txt, wt, col], i) => { s += t(x + w / 2, y + h / 2 - total / 2 + i * size * 1.3 + size * 0.35, X(txt), { size, weight: wt, fill: col, anchor: 'middle' }); });
  return s;
}

// State circle for finite state machines / Turing machines.
export function state(cx, cy, label, { r = 34, fill = '#ffffff', halt = false, size = 20 } = {}) {
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${C.ink}" stroke-width="3"/>`;
  if (halt) s += `<circle cx="${cx}" cy="${cy}" r="${r - 7}" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`;
  return s + t(cx, cy + size * 0.35, X(label), { size, weight: 700, anchor: 'middle' });
}

// Bit/value cells in a row with a left label. vals: array of strings.
export function cellRow(x, y, vals, { cw = 54, h = 44, size = 20, fills = null, edge = C.ink } = {}) {
  return vals.map((v, i) => cell(x + i * cw, y, cw, h, String(v), { size, weight: 700, rx: 0, sw: 2, edge, fill: fills ? fills(i, v) : '#ffffff' })).join('');
}

// Database table box: header = table name, then one row per attribute. attrs: [{ n, pk, fk }].
// Primary keys are bold and underlined with a PK tag; foreign keys carry an FK tag.
export function dbTable(x, y, w, name, attrs, { rh = 34, size = 18 } = {}) {
  const h = 38 + attrs.length * rh;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#ffffff" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += `<path d="M${x} ${y + 38} V${y + 8} Q${x} ${y} ${x + 8} ${y} H${x + w - 8} Q${x + w} ${y} ${x + w} ${y + 8} V${y + 38} Z" fill="${C.tealDark}"/>`;
  s += t(x + w / 2, y + 26, X(name), { size: 19, weight: 700, fill: '#ffffff', anchor: 'middle' });
  attrs.forEach((a, i) => {
    const ay = y + 38 + i * rh;
    if (i) s += `<line x1="${x}" y1="${ay}" x2="${x + w}" y2="${ay}" stroke="${C.panelEdge}" stroke-width="1.5"/>`;
    s += `<text x="${x + 12}" y="${ay + rh / 2 + size * 0.35}" font-size="${size}" font-weight="${a.pk ? 700 : 400}" fill="${C.ink}"${a.pk ? ' text-decoration="underline"' : ''}>${X(a.n)}</text>`;
    const tag = [a.pk ? 'PK' : '', a.fk ? 'FK' : ''].filter(Boolean).join(', ');
    if (tag) s += t(x + w - 12, ay + rh / 2 + 6, tag, { size: 15, weight: 700, fill: a.pk ? C.olive : C.rust, anchor: 'end' });
  });
  return { svg: s, h };
}
