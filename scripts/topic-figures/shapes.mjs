// Small drawing helpers shared by newer lesson scripts (axes, dashed guides, dots, a text panel).
import { C, panel, t } from './style.mjs';

export const axes = (x0, y0, w, h, xl, yl) => [
  `<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`,
  `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - h}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`,
  t(x0 + w - 4, y0 + 40, xl, { size: 18, weight: 700, anchor: 'end' }),
  t(x0 - 14, y0 - h - 12, yl, { size: 18, weight: 700, anchor: 'start' }),
].join('');

export const dash = (x1, y1, x2, y2, col = C.ink, w = 2) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-dasharray="6 6"/>`;

export const line = (x1, y1, x2, y2, col = C.ink, w = 3) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;

export const dot = (x, y, fill = C.mustard, r = 9) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${C.ink}" stroke-width="2.5"/>`;

export const rect = (x, y, w, h, fill, edge = C.ink, sw = 2.5, rx = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${edge}" stroke-width="${sw}"/>`;

// A white panel with a bold first line and plain lines below. lines: [text, {fill, weight}?]
export function note(x, y, w, lines, { head = true } = {}) {
  const lh = 30, pad = 36;
  const h = lines.length * lh + 32;
  let s = panel(x, y, w, h, '#ffffff', C.panelEdge);
  lines.forEach((l, i) => {
    const [txt, o = {}] = Array.isArray(l) ? l : [l];
    s += t(x + 20, y + pad + i * lh, txt, { size: 17, weight: head && i === 0 ? 700 : 400, ...o });
  });
  return { svg: s, height: h };
}
