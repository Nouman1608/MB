// Layout helpers for the Cambridge IGCSE Biology (0610) revision-notes figures.
// Re-exports the shared card/flow helpers (via the O Level set) and adds label lines for drawn diagrams.
import { C, svg, t, card, wrap, stack, hflow, grid, chains, cols, fork, loop4, eqrows, line } from './cambridge-o-level-biology-helpers.mjs';

export { C, svg, t, card, wrap, stack, hflow, grid, chains, cols, fork, loop4, eqrows, line };
export const SLUG = 'cambridge-igcse-biology-0610-';

// Label with a leader line: the line runs from the structure point (px,py) to the text anchor point (tx,ty).
// side 'r' puts text to the right of (tx,ty), 'l' to the left. Returns svg.
export function lab(px, py, tx, ty, text, { side = 'r', size = 18, weight = 600, fill = C.ink, dot = true } = {}) {
  const gap = 8;
  const x = side === 'r' ? tx + gap : tx - gap;
  const lines = Array.isArray(text) ? text : [text];
  let s = `<line x1="${px}" y1="${py}" x2="${tx}" y2="${ty}" stroke="${C.ink}" stroke-width="2"/>`;
  if (dot) s += `<circle cx="${px}" cy="${py}" r="4.5" fill="${C.ink}"/>`;
  lines.forEach((l, i) => { s += t(x, ty + 6 + i * Math.round(size * 1.25) - (lines.length - 1) * Math.round(size * 0.6), l, { size, weight, fill, anchor: side === 'r' ? 'start' : 'end' }); });
  return s;
}
// Straight arrow with arrowhead at the end.
export const arr = (x1, y1, x2, y2, color = C.ink, marker = 'ah', w = 3.5, dashed = false) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" marker-end="url(#${marker})"${dashed ? ' stroke-dasharray="8 6"' : ''}/>`;
export const box = (x, y, w, h, fill = '#fff', edge = C.panelEdge, rx = 12, sw = 2.5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${edge}" stroke-width="${sw}"/>`;
export const FILL = { cream: C.cream, teal: C.tealLight, green: '#d9ead3', pink: '#f1d3c3', blue: '#d6e4f3' };
