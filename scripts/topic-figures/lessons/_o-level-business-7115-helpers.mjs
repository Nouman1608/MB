import { C, svg } from '../style.mjs';
import { tx, rect, pill, harrow, varrow, wrap, LH, para, line } from './_o-level-commerce-rg-helpers.mjs';
export { C, svg, tx, rect, pill, harrow, varrow, wrap, LH, para, line };

// Two columns of labelled rows. side = { head, fill, edge, rows: [[label, text], ...] }
export function compare2(title, left, right, { w = 900, foot = '', colW = 410, subtitle = '', independent = false } = {}) {
  const gap = w - 2 * colW - 2 * 30;
  const xs = [30, 30 + colW + gap];
  const size = 17;
  const lines = (s) => wrap(s, colW - 56, size);
  const N = Math.max(left.rows.length, right.rows.length);
  const rhs = [left, right].map((sd) => sd.rows.map((r, i) => (independent ? lines(r[1]).length : Math.max(lines(left.rows[i]?.[1] ?? '').length, lines(right.rows[i]?.[1] ?? '').length)) * LH(size) + 44));
  const rh = rhs[0];
  const top = subtitle ? 126 : 100;
  let body = '';
  [left, right].forEach((side, k) => {
    const x = xs[k];
    body += pill(x, top, colW, 54, side.head, { fill: side.fill, edge: side.edge, size: 21 });
    let y = top + 64;
    side.rows.forEach(([lab, txt], i) => {
      body += rect(x, y, colW, rhs[k][i], { fill: '#ffffff', edge: C.panelEdge });
      body += tx(x + 20, y + 26, lab.toUpperCase(), { size: 14, weight: 700, fill: side.edge });
      lines(txt).forEach((l, j) => { body += tx(x + 20, y + 26 + 24 + j * LH(size) - 4, l, { size }); });
      y += rhs[k][i] + 10;
    });
  });
  const total = top + 64 + Math.max(...rhs.map((r) => r.reduce((a, b) => a + b + 10, 0)));
  let h = total + 10;
  if (foot) { body += tx(w / 2, total + 28, foot, { size: 17, anchor: 'middle', fill: C.muted }); h = total + 54; }
  return svg(w, h, title, body, subtitle);
}

// Horizontal/wrapped steps: items [{n, text}] laid out in a column list with numbered badges.
export function stepList(title, items, { w = 900, foot = '', subtitle = '', fill = C.tealLight, edge = C.tealDark, cols = 1 } = {}) {
  const top = subtitle ? 126 : 100;
  const colW = (w - 60 - (cols - 1) * 24) / cols;
  const per = Math.ceil(items.length / cols);
  const rowH = 62;
  let body = '';
  items.forEach((it, i) => {
    const c = Math.floor(i / per), r = i % per;
    const x = 30 + c * (colW + 24), y = top + r * (rowH + 26);
    body += rect(x, y, colW, rowH, { fill, edge, sw: 2.5 });
    body += `<circle cx="${x + 34}" cy="${y + rowH / 2}" r="19" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>` + tx(x + 34, y + rowH / 2 + 7, String(i + 1), { size: 20, weight: 700, anchor: 'middle' });
    const ls = wrap(it, colW - 100, 18);
    const y0 = y + rowH / 2 - ((ls.length - 1) * LH(18)) / 2 + 6;
    ls.forEach((l, j) => { body += tx(x + 68, y0 + j * LH(18), l, { size: 18 }); });
    if (r < per - 1) body += varrow(x + 34, y + rowH + 2, y + rowH + 24, { w: 3 });
  });
  const total = top + per * (rowH + 26);
  let h = total;
  if (foot) { body += tx(w / 2, total + 14, foot, { size: 17, anchor: 'middle', fill: C.muted }); h = total + 40; }
  return svg(w, h, title, body, subtitle);
}

// Cause -> response style rows. rows: [[left, right], ...]
export function mapRows(title, lh, rh, rows, { w = 900, foot = '', subtitle = '', lw = 400 } = {}) {
  const top = subtitle ? 126 : 100, size = 18, gap = 70, rw = w - 60 - lw - gap;
  let body = pill(30, top, lw, 46, lh, { fill: C.cream, edge: C.olive, size: 19 }) + pill(30 + lw + gap, top, rw, 46, rh, { fill: C.tealLight, edge: C.tealDark, size: 19 });
  let y = top + 58;
  rows.forEach(([a, b]) => {
    const la = wrap(a, lw - 40, size), lb = wrap(b, rw - 40, size);
    const h = Math.max(la.length, lb.length) * LH(size) + 30;
    body += rect(30, y, lw, h, { fill: '#ffffff', edge: C.panelEdge });
    body += rect(30 + lw + gap, y, rw, h, { fill: '#ffffff', edge: C.tealDark });
    body += harrow(30 + lw + 8, 30 + lw + gap - 8, y + h / 2, { w: 3.5 });
    la.forEach((l, j) => { body += tx(50, y + h / 2 - ((la.length - 1) * LH(size)) / 2 + 6 + j * LH(size), l, { size }); });
    lb.forEach((l, j) => { body += tx(50 + lw + gap, y + h / 2 - ((lb.length - 1) * LH(size)) / 2 + 6 + j * LH(size), l, { size, weight: 600 }); });
    y += h + 10;
  });
  let h = y;
  if (foot) { body += tx(w / 2, y + 20, foot, { size: 17, anchor: 'middle', fill: C.muted }); h = y + 46; }
  return svg(w, h, title, body, subtitle);
}
