// Shared drawing helpers for the AQA GCSE Physics (8463) figure scripts.
import { C, t, arrow } from './style.mjs';

export const SLUG = 'aqa-gcse-physics-8463-';
export const sb = (s, size = 14) => `<tspan baseline-shift="sub" font-size="${size}">${s}</tspan>`;
export const sp = (s, size = 14) => `<tspan baseline-shift="super" font-size="${size}">${s}</tspan>`;

export const wire = (pts, col = C.ink, w = 3) =>
  `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;

// Resistor: white box over the wire. vertical for a vertical wire.
export const res = (cx, cy, vertical = false) => {
  const w = vertical ? 24 : 56, h = vertical ? 56 : 24;
  return `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`;
};

// Cell on a horizontal wire: long thin plate (positive) on the left, short thick plate on the right.
export const cellH = (cx, cy) =>
  `<rect x="${cx - 14}" y="${cy - 24}" width="28" height="48" fill="${C.bg}"/>` +
  `<line x1="${cx - 8}" y1="${cy - 20}" x2="${cx - 8}" y2="${cy + 20}" stroke="${C.ink}" stroke-width="3"/>` +
  `<line x1="${cx + 8}" y1="${cy - 11}" x2="${cx + 8}" y2="${cy + 11}" stroke="${C.ink}" stroke-width="7"/>`;

// Lamp: circle with a cross.
export const lamp = (cx, cy, r = 24) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>` +
  `<line x1="${cx - r * 0.7}" y1="${cy - r * 0.7}" x2="${cx + r * 0.7}" y2="${cy + r * 0.7}" stroke="${C.ink}" stroke-width="3"/>` +
  `<line x1="${cx + r * 0.7}" y1="${cy - r * 0.7}" x2="${cx - r * 0.7}" y2="${cy + r * 0.7}" stroke="${C.ink}" stroke-width="3"/>`;

// Meter: circle with a letter (A or V).
export const meter = (cx, cy, letter, r = 24) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>` +
  t(cx, cy + 8, letter, { size: 22, weight: 700, anchor: 'middle' });

// Axes with arrowheads: origin (x0,y0), width w, height h.
export const ax = (x0, y0, w, h, xl, yl) =>
  `<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>` +
  `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - h}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>` +
  t(x0 + w, y0 + 36, xl, { size: 18, weight: 700, anchor: 'end' }) +
  t(x0 - 10, y0 - h - 14, yl, { size: 18, weight: 700, anchor: 'start' });

// Smooth/straight curve as a polyline from sampled points.
export const poly = (pts, col = C.ink, w = 4) =>
  `<polyline points="${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;

// Rounded labelled box.
export const box = (x, y, w, h, fill = '#ffffff', edge = C.ink, sw = 2.5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${edge}" stroke-width="${sw}"/>`;

export { C, t, arrow };
