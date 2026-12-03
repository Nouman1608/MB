// OCR GCSE Maths J560 5.02 Direct and inverse proportion: the two graphs and their constants.
import { C, t, ln, dsh, pline, circ, make, box } from '../ocr-gcse-maths-j560-helpers.mjs';
export const slug = 'ocr-gcse-mathematics-j560-direct-and-inverse-proportion';
const o = [];
function axes(ox, oy, w, h) {
  return [
    ln(ox, oy, ox + w, oy, C.ink, 3), ln(ox, oy, ox, oy - h, C.ink, 3),
    `<path d="M${ox + w - 12},${oy - 7} L${ox + w},${oy} L${ox + w - 12},${oy + 7}" fill="none" stroke="${C.ink}" stroke-width="3"/>`,
    `<path d="M${ox - 7},${oy - h + 12} L${ox},${oy - h} L${ox + 7},${oy - h + 12}" fill="none" stroke="${C.ink}" stroke-width="3"/>`,
    t(ox + w, oy + 26, 'x', { size: 20, weight: 700, anchor: 'end' }), t(ox - 14, oy - h + 8, 'y', { size: 20, weight: 700, anchor: 'end' }),
  ].join('');
}
// left: direct y = kx (k = 1 shown on a square scale: line through the origin)
o.push(`<rect x="25" y="125" width="420" height="440" rx="14" fill="#fff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
o.push(t(235, 165, 'Direct: y = kx', { size: 25, weight: 700, anchor: 'middle', fill: C.tealDark }));
const ox = 90, oy = 450, s = 80;
o.push(axes(ox, oy, 320, 240));
const k = 0.8;
o.push(ln(ox, oy, ox + 3.5 * s, oy - k * 3.5 * s, C.tealDark, 5));
// two points on the line with equal ratio y/x

const P = (x) => [ox + x * s, oy - k * x * s];
for (const x of [1, 2.5]) { const [px, py] = P(x); o.push(dsh(px, oy, px, py, C.muted), dsh(ox, py, px, py, C.muted), circ(px, py, 8, C.mustard)); }
o.push(t(235, 500, 'the ratio y/x is constant', { size: 21, weight: 700, anchor: 'middle' }));
o.push(t(235, 532, 'twice as many cost twice as much', { size: 18, anchor: 'middle', fill: C.muted }));
// right: inverse y = k/x
o.push(`<rect x="455" y="125" width="420" height="440" rx="14" fill="#fff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
o.push(t(665, 165, 'Inverse: y = k/x', { size: 25, weight: 700, anchor: 'middle', fill: C.rust }));
const ix = 520, iy = 450, sx = 80, sy = 80;
o.push(axes(ix, iy, 320, 240));
const curve = []; for (let x = 0.45; x <= 3.7; x += 0.05) curve.push([ix + x * sx, iy - (1 / x) * sy]);
o.push(pline(curve, C.rust, 5));
// rectangles x*y = k with x = 1 and x = 2 (areas equal)
for (const x of [1, 2]) { const px = ix + x * sx, py = iy - (1 / x) * sy; o.push(`<rect x="${ix}" y="${py}" width="${x * sx}" height="${iy - py}" fill="none" stroke="${C.muted}" stroke-width="2.5" stroke-dasharray="8 7"/>`, circ(px, py, 8, C.mustard)); }
o.push(t(665, 500, 'the product xy is constant', { size: 21, weight: 700, anchor: 'middle' }));
o.push(t(665, 532, 'more workers or pumps: less time', { size: 18, anchor: 'middle', fill: C.muted }));
export const figures = [{
  name: '01-direct-inverse-graphs', after: '## Spotting the type of proportion',
  svg: make('prop', 600, 'Direct and inverse proportion', o, 'Ratio y/x constant, or product xy constant'),
  alt: 'Two graphs. Direct proportion y = kx is a straight line through the origin, and the ratio y over x is constant. Inverse proportion y = k over x is a curve that falls as x increases; dashed rectangles from the axes to two points on the curve have equal area, so the product xy is constant.',
  caption: 'Direct proportion: y = kx, so y/x is constant. Inverse proportion: y = k/x, so xy is constant.',
}];
