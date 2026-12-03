// Local helpers shared by the IB DP Economics figure scripts.
import { C, svg, panel, t, arrow } from '../style.mjs';
import { note, rect, line, dot, dash } from '../shapes.mjs';

export { C, svg, panel, t, arrow, note, rect, line, dot, dash };
export const W = 900;

// Word-wrap a string to at most n characters per line.
export function wrap(s, n) {
  const out = []; let cur = '';
  for (const w of s.split(' ')) {
    if ((cur + ' ' + w).trim().length > n) { out.push(cur.trim()); cur = w; } else cur += ' ' + w;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

// A rounded card with a bold title and wrapped body text, centred or left-aligned.
export function card(x, y, w, h, { fill = C.tealLight, edge = C.tealDark, title = '', body = '', chars = 30, size = 15, tsize = 18, lh = 21, tcol, anchor = 'middle' } = {}) {
  const o = [rect(x, y, w, h, fill, edge, 3, 14)];
  const cx = anchor === 'middle' ? x + w / 2 : x + 16;
  let yy = y + 14 + tsize;
  if (title) {
    wrap(title, Math.floor(chars * 18 / tsize)).forEach((l) => { o.push(t(cx, yy, l, { size: tsize, weight: 700, anchor, fill: tcol || edge })); yy += tsize + 5; });
    yy += 4;
  }
  (Array.isArray(body) ? body : wrap(body, chars)).forEach((l) => { o.push(t(cx, yy, l, { size, anchor })); yy += lh; });
  return o.join('');
}

// Smooth curve through points (Catmull-Rom to cubic Bezier).
export function smooth(pts, col = C.ink, w = 4.5) {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

// Finish a figure: body parts, then a note panel at y, returning the final svg string.
export function finish(title, parts, y, lines, subtitle) {
  const n = note(50, y, 800, lines);
  parts.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 36), title, parts.join('\n'), subtitle);
}

export const sub = (n) => n;
