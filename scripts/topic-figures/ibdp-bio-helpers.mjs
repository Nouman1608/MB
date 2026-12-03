// Small helpers shared by the IB DP Biology revision-notes figures.
import { C, t } from './style.mjs';

// Rounded box with centred multi-line text. lines: strings or [text, {weight, fill, size}]
export function box(x, y, w, h, lines, { fill = '#ffffff', edge = C.panelEdge, size = 19, lh = 26, sw = 2.5, rx = 12 } = {}) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${edge}" stroke-width="${sw}"/>`;
  const n = lines.length;
  const y0 = y + h / 2 - ((n - 1) * lh) / 2 + size * 0.35;
  lines.forEach((l, i) => {
    const [txt, o = {}] = Array.isArray(l) ? l : [l];
    s += t(x + w / 2, y0 + i * lh, txt, { size, anchor: 'middle', ...o });
  });
  return s;
}
export const numBadge = (cx, cy, n, fill = C.ink) =>
  `<circle cx="${cx}" cy="${cy}" r="17" fill="${fill}"/>` + t(cx, cy + 6.5, String(n), { size: 18, weight: 700, fill: '#ffffff', anchor: 'middle' });
