// Small drawing helpers shared by the Cambridge O Level Physics (5054) figure scripts.
import { C, t } from './style.mjs';

export const SLUG = 'cambridge-o-level-physics-5054-';

export const wire = (pts, col = C.ink, w = 3) =>
  `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;

// Resistor symbol (a white box drawn over the wire). vertical=true for a vertical wire.
export const res = (cx, cy, vertical = false, label = '') => {
  const w = vertical ? 24 : 56, h = vertical ? 56 : 24;
  return `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>` + label;
};

// Cell symbol on a vertical wire: long thin plate (positive) on top, short thick plate below.
export const cellV = (cx, cy) =>
  `<rect x="${cx - 24}" y="${cy - 14}" width="48" height="28" fill="#ffffff"/>` +
  `<line x1="${cx - 20}" y1="${cy - 8}" x2="${cx + 20}" y2="${cy - 8}" stroke="${C.ink}" stroke-width="3"/>` +
  `<line x1="${cx - 11}" y1="${cy + 8}" x2="${cx + 11}" y2="${cy + 8}" stroke="${C.ink}" stroke-width="7"/>` +
  `<line x1="${cx}" y1="${cy - 30}" x2="${cx}" y2="${cy - 8}" stroke="${C.ink}" stroke-width="3"/>` +
  `<line x1="${cx}" y1="${cy + 8}" x2="${cx}" y2="${cy + 30}" stroke="${C.ink}" stroke-width="3"/>`;

// Graph axes crossing at the centre (cx, cy) with half-lengths hx, hy; labels xl, yl.
export const axes4 = (cx, cy, hx, hy, xl, yl) =>
  `<line x1="${cx - hx}" y1="${cy}" x2="${cx + hx}" y2="${cy}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>` +
  `<line x1="${cx}" y1="${cy + hy}" x2="${cx}" y2="${cy - hy}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>` +
  t(cx + hx - 2, cy + 28, xl, { size: 18, weight: 700, anchor: 'end' }) +
  t(cx + 12, cy - hy + 14, yl, { size: 18, weight: 700 });
