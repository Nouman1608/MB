// Layout helpers for the IB DP World History figures: timelines, tables, chains and card grids.
// All figures are 900 wide (shown on phones), so body text is never below 18 px.
import { C, svg, panel, t, tl, arrow } from '../style.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Approximate Inter glyph widths (fraction of font size), slightly generous so text never overflows.
function width(s, size, bold) {
  let w = 0;
  for (const ch of String(s)) {
    if (" .,:;'!|ijl".includes(ch)) w += 0.29;
    else if ('ftrI()-"/'.includes(ch)) w += 0.40;
    else if ('mwMW'.includes(ch)) w += 0.86;
    else if (ch >= 'A' && ch <= 'Z') w += 0.68;
    else if (ch >= '0' && ch <= '9') w += 0.62;
    else w += 0.565;
  }
  return w * size * (bold ? 1.06 : 1);
}

function wrap(s, max, size, bold = false) {
  const lines = [''];
  for (const word of String(s).split(' ')) {
    const cur = lines[lines.length - 1];
    if (cur && width(`${cur} ${word}`, size, bold) > max) lines.push(word);
    else lines[lines.length - 1] = cur ? `${cur} ${word}` : word;
  }
  for (const l of lines) if (width(l, size, bold) > max * 1.04) throw new Error(`word too wide: ${l}`);
  return lines;
}

const LH = (size) => Math.round(size * 1.32);

// Text block with its top edge at y. A '\n' starts a new line; items starting with '• ' hang-indent.
function block(x, y, w, s, { size = 19, bold = false, fill = C.ink, anchor = 'start' } = {}) {
  const lh = LH(size);
  let out = '', n = 0;
  for (const para of String(s).split('\n')) {
    const bullet = para.startsWith('• ');
    const indent = bullet ? 17 : 0;
    const lines = wrap(bullet ? para.slice(2) : para, w - indent, size, bold);
    if (bullet) out += `<circle cx="${x + 5}" cy="${y + n * lh + size * 0.62}" r="4" fill="${C.tealDark}"/>`;
    out += tl(x + indent, y + n * lh + size * 0.95, lines.map(esc), { size, weight: bold ? 700 : 400, fill, anchor }, lh);
    n += lines.length;
  }
  return { svg: out, h: n * lh };
}

// Title (and optional subtitle), wrapped; returns the svg and the y where content starts.
function frame(title, sub) {
  let y = 22, s = '';
  const tb = block(450, y, 840, title, { size: 29, bold: true, anchor: 'middle' });
  s += tb.svg; y += tb.h + 6;
  if (sub) { const sb = block(450, y, 840, sub, { size: 19, fill: C.muted, anchor: 'middle' }); s += sb.svg; y += sb.h + 4; }
  return { s, y: y + 14 };
}

function finish(body, y, note) {
  let out = body;
  if (note) {
    const m = block(0, 0, 796, note, { size: 18 });
    out += panel(30, y + 6, 840, m.h + 26, C.cream, C.olive) + block(52, y + 19, 796, note, { size: 18 }).svg;
    y += m.h + 38;
  }
  const H = Math.ceil(y + 18);
  return svg(900, H, '', out);
}

// Vertical timeline. items: ['#', 'Group heading'] or [date, text].
export function tline(title, sub, items, { note, dateW = 176 } = {}) {
  const f = frame(title, sub);
  let y = f.y, body = f.s;
  const spine = 30 + dateW + 18, tx = spine + 24, tw = 870 - tx;
  let run = null;
  const dots = [];
  let lines = '', cards = '';
  const close = () => { if (run && run.last > run.first) lines += `<line x1="${spine}" y1="${run.first}" x2="${spine}" y2="${run.last}" stroke="${C.tealDark}" stroke-width="4"/>`; run = null; };
  for (const [date, text] of items) {
    if (date === '#') {
      close();
      const h = block(0, 0, 800, text, { size: 20, bold: true }).h + 14;
      cards += `<rect x="30" y="${y}" width="840" height="${h}" rx="10" fill="${C.teal}"/>` + block(46, y + 7, 800, text, { size: 20, bold: true }).svg;
      y += h + 10;
      continue;
    }
    const d = block(0, 0, dateW, date, { size: 19, bold: true });
    const x = block(0, 0, tw - 26, text, { size: 19 });
    const h = Math.max(d.h, x.h) + 18;
    const cy = y + h / 2;
    cards += panel(tx, y, tw, h) + block(tx + 13, y + (h - x.h) / 2, tw - 26, text, { size: 19 }).svg;
    cards += block(spine - 18, y + (h - d.h) / 2, dateW, date, { size: 19, bold: true, anchor: 'end' }).svg;
    dots.push(`<circle cx="${spine}" cy="${cy}" r="8" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
    if (!run) run = { first: cy, last: cy }; else run.last = cy;
    y += h + 8;
  }
  close();
  body += lines + cards + dots.join('');
  return finish(body, y, note);
}

// Comparison table. headers: column headings including the row-label column; rows: [label, ...cells].
export function table(title, sub, headers, rows, { widths, note, size = 18 } = {}) {
  const f = frame(title, sub);
  let y = f.y, body = f.s;
  const n = headers.length;
  const ws = widths || [180, ...Array(n - 1).fill((840 - 180) / (n - 1))];
  if (Math.abs(ws.reduce((a, b) => a + b, 0) - 840) > 1) throw new Error('widths must sum to 840');
  const xs = ws.map((_, i) => 30 + ws.slice(0, i).reduce((a, b) => a + b, 0));
  const hh = Math.max(...headers.map((h, i) => block(0, 0, ws[i] - 20, h || ' ', { size: 19, bold: true }).h)) + 18;
  headers.forEach((h, i) => {
    body += `<rect x="${xs[i] + 2}" y="${y}" width="${ws[i] - 4}" height="${hh}" rx="8" fill="${C.teal}" stroke="${C.ink}" stroke-width="1.5"/>`;
    if (h) body += block(xs[i] + 11, y + 9, ws[i] - 20, h, { size: 19, bold: true }).svg;
  });
  y += hh + 6;
  for (const r of rows) {
    if (r.length !== n) throw new Error(`row length ${r[0]}`);
    const rh = Math.max(...r.map((c, i) => block(0, 0, ws[i] - 20, c, { size, bold: i === 0 }).h)) + 20;
    r.forEach((c, i) => {
      body += `<rect x="${xs[i] + 2}" y="${y}" width="${ws[i] - 4}" height="${rh}" rx="8" fill="${i === 0 ? C.cream : C.panel}" stroke="${i === 0 ? C.olive : C.panelEdge}" stroke-width="2"/>`;
      body += block(xs[i] + 11, y + 10, ws[i] - 20, c, { size, bold: i === 0 }).svg;
    });
    y += rh + 6;
  }
  return finish(body, y, note);
}

function stepBox(y, head, text, fill = C.panel, edge = C.panelEdge) {
  const hb = block(0, 0, 796, head, { size: 20, bold: true });
  const xb = text ? block(0, 0, 796, text, { size: 19 }) : { h: 0 };
  const h = hb.h + xb.h + (text ? 4 : 0) + 24;
  let s = panel(30, y, 840, h, fill, edge) + block(52, y + 12, 796, head, { size: 20, bold: true }).svg;
  if (text) s += block(52, y + 16 + hb.h, 796, text, { size: 19 }).svg;
  return { s, h };
}

// Stacked boxes joined by downward arrows. steps: [head, text].
export function chain(title, sub, steps, { note } = {}) {
  const f = frame(title, sub);
  let y = f.y, body = f.s;
  steps.forEach(([head, text], i) => {
    const b = stepBox(y, head, text);
    body += b.s; y += b.h;
    if (i < steps.length - 1) { body += arrow(450, y + 3, 450, y + 29); y += 34; } else y += 8;
  });
  return finish(body, y, note);
}

// Grid of cards [head, text]; optional result [head, text] below, joined by one arrow.
export function cards(title, sub, items, { cols = 2, result, note } = {}) {
  const f = frame(title, sub);
  let y = f.y, body = f.s;
  const gap = 12;
  for (let i = 0; i < items.length; i += cols) {
    const row = items.slice(i, i + cols);
    const cw = (840 - gap * (row.length - 1)) / row.length;
    const hh = Math.max(...row.map(([h]) => block(0, 0, cw - 28, h, { size: 20, bold: true }).h)) + 18;
    const rh = hh + Math.max(...row.map(([, x]) => block(0, 0, cw - 30, x, { size: 18 }).h)) + 26;
    row.forEach(([head, text], j) => {
      const x = 30 + j * (cw + gap);
      body += panel(x, y, cw, rh);
      body += `<rect x="${x + 2}" y="${y + 2}" width="${cw - 4}" height="${hh}" rx="12" fill="${C.teal}"/>`;
      body += block(x + 14, y + 11, cw - 28, head, { size: 20, bold: true }).svg;
      body += block(x + 15, y + hh + 13, cw - 30, text, { size: 18 }).svg;
    });
    y += rh + gap;
  }
  if (result) {
    body += arrow(450, y - 6, 450, y + 28); y += 34;
    const b = stepBox(y, result[0], result[1], C.cream, C.olive);
    body += b.s; y += b.h + 8;
  }
  return finish(body, y, note);
}
