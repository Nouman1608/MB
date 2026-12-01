// Shared drawing helpers for the Cambridge IGCSE Computer Science (0478) revision-notes figures.
import { C, t, arrow } from '../style.mjs';

export const W = 900;
const FONT_MONO = "'DejaVu Sans Mono', 'Courier New', monospace";

// Centred multi-line text. lines: string | [string, opts]
export const tc = (x, y, lines, o = {}, lh) =>
  lines.map((l, i) => {
    const [s, oo = {}] = Array.isArray(l) ? l : [l];
    return t(x, y + i * (lh || (o.size || 18) * 1.3), s, { anchor: 'middle', ...o, ...oo });
  }).join('');

// Monospace text (code, binary strings)
export const tm = (x, y, s, { size = 18, fill = C.ink, anchor = 'start', weight = 400 } = {}) =>
  `<text x="${x}" y="${y}" font-family="${FONT_MONO}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${s}</text>`;

// Rounded box with centred text lines (first line bold when there is more than one line unless head=false)
export function box(x, y, w, h, lines, { fill = C.panel, edge = C.panelEdge, sw = 2.5, size = 18, color = C.ink, dashed = false, head = true, rx = 12, lh } = {}) {
  const l = lh || size * 1.3;
  const n = lines.length;
  const y0 = y + h / 2 - ((n - 1) * l) / 2 + size * 0.35;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${edge}" stroke-width="${sw}"${dashed ? ' stroke-dasharray="7 5"' : ''}/>`;
  lines.forEach((ln, i) => {
    const [txt, o = {}] = Array.isArray(ln) ? ln : [ln];
    s += t(x + w / 2, y0 + i * l, txt, { size, anchor: 'middle', fill: color, weight: head && n > 1 && i === 0 ? 700 : 400, ...o });
  });
  return s;
}

export const circ = (cx, cy, r, label, fill = C.mustard, size = 18) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${C.ink}" stroke-width="2.5"/>` +
  t(cx, cy + size * 0.35, label, { size, weight: 700, anchor: 'middle' });

// Vertical numbered steps joined by arrows. items: [[main, sub?], ...]
export function steps(x, y, w, items, { h = 64, gap = 26, size = 19 } = {}) {
  let s = '';
  items.forEach((it, i) => {
    const yy = y + i * (h + gap);
    const [main, sub] = it;
    s += `<rect x="${x}" y="${yy}" width="${w}" height="${h}" rx="12" fill="${C.panel}" stroke="${C.panelEdge}" stroke-width="2.5"/>`;
    s += circ(x + 36, yy + h / 2, 20, String(i + 1), C.mustard, 19);
    if (sub) {
      s += t(x + 74, yy + h / 2 - 5, main, { size, weight: 700 });
      s += t(x + 74, yy + h / 2 + 22, sub, { size: size - 3, fill: C.muted });
    } else {
      s += t(x + 74, yy + h / 2 + size * 0.35, main, { size, weight: 700 });
    }
    if (i < items.length - 1) s += arrow(x + 36, yy + h, x + 36, yy + h + gap, { w: 3 });
  });
  return { svg: s, height: items.length * h + (items.length - 1) * gap };
}
