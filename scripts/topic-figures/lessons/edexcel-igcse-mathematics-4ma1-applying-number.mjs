// Edexcel IGCSE Mathematics A (4MA1) 1.10: area and volume unit factors from the notes' metric table.
import { assert, C, svg, t, line, panel, rect, poly, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-applying-number';

assert.equal(100 * 100, 10000);
assert.equal(100 * 100 * 100, 1000000);
assert.equal(1000000 / 1000, 1000); // 1 m3 = 1 000 000 cm3 = 1000 litres at 1000 cm3 per litre
const o = [];
// Left: the square metre
o.push(panel(30, 110, 400, 360), panel(470, 110, 400, 360));
o.push(t(230, 148, 'Area: 1 m by 1 m', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
const sx = 130, sy = 195, s = 200;
o.push(rect(sx, sy, s, s, C.tealLight, C.ink, 3));
o.push(rect(sx + 30, sy + 75, 140, 50, '#ffffff', C.panelEdge, 2, 8));
o.push(t(sx + 100, sy + 108, '1 m²', { size: 22, weight: 700, anchor: 'middle' }));
o.push(t(sx + s / 2, sy - 8, '1 m = 100 cm', { size: 17, weight: 700, anchor: 'middle' }));
o.push(`<text x="${sx - 12}" y="${sy + s / 2}" font-size="17" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 ${sx - 12} ${sy + s / 2})">1 m = 100 cm</text>`);
o.push(t(230, 435, '100 × 100 = 10 000 cm²', { size: 22, weight: 700, anchor: 'middle', fill: C.rust }));
// Right: the cubic metre (oblique drawing)
o.push(t(670, 148, 'Volume: 1 m by 1 m by 1 m', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
const fx = 560, fy = 230, fs = 150, ox = 55, oy = -55;
o.push(poly([[fx, fy], [fx + fs, fy], [fx + fs + ox, fy + oy], [fx + ox, fy + oy]], '#e9f1ef', C.ink, 3));
o.push(poly([[fx + fs, fy], [fx + fs + ox, fy + oy], [fx + fs + ox, fy + fs + oy], [fx + fs, fy + fs]], '#cfe0dd', C.ink, 3));
o.push(poly([[fx, fy], [fx + fs, fy], [fx + fs, fy + fs], [fx, fy + fs]], C.tealLight, C.ink, 3));
o.push(t(fx + fs / 2, fy + fs + 26, '100 cm', { size: 17, weight: 700, anchor: 'middle' }));
o.push(t(fx - 10, fy + fs / 2 + 6, '100 cm', { size: 17, weight: 700, anchor: 'end' }));
o.push(t(fx + fs + ox + 8, fy + fs / 2 + oy / 2 - 30, '100 cm', { size: 17, weight: 700, anchor: 'start' }));
o.push(t(670, 435, '100 × 100 × 100 = 1 000 000 cm³', { size: 21, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(panel(30, 485, 840, 55, '#ffffff'));
o.push(t(W / 2, 520, '1 cm³ = 1 ml  ·  1000 cm³ = 1 litre  ·  1 m³ = 1000 litres', { size: 19, weight: 700, anchor: 'middle' }));
export const figures = [fig('01-area-and-volume-unit-factors', '## Metric units in context (1.10 B)',
  svg(W, 570, 'Area and volume units: convert the lengths first', o.join('\n')),
  'A square of side 1 m marked 100 cm, giving 100 × 100 = 10 000 cm², and a cube of side 1 m marked 100 cm, giving 1 000 000 cm³, with 1000 cm³ equal to 1 litre.',
  'Convert the lengths first: 1 m² = 100 × 100 = 10 000 cm² and 1 m³ = 100 × 100 × 100 = 1 000 000 cm³, which is 1000 litres.')];
