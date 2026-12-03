// Edexcel IGCSE Mathematics A (4MA1) 4.9: the compound-shape example in the notes (10 cm by 6 cm rectangle plus a semicircle of diameter 6 cm).
import { assert, C, svg, t, line, dash, panel, rect, W, fig, note } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-mensuration-of-2d-shapes';

const area = 10 * 6 + 0.5 * Math.PI * 3 ** 2;
const perim = 10 + 10 + 6 + Math.PI * 3;
assert.equal(area.toFixed(1), '74.1');
assert.equal(perim.toFixed(1), '35.4');
assert.equal((0.5 * Math.PI * 9).toFixed(1), '14.1');
const k = 40, x0 = 120, y0 = 170;
const o = [];
o.push(rect(x0, y0, 10 * k, 6 * k, C.tealLight, 'none', 0));
o.push(`<path d="M${x0 + 10 * k},${y0} A${3 * k},${3 * k} 0 0 1 ${x0 + 10 * k},${y0 + 6 * k} Z" fill="${C.cream}" stroke="none"/>`);
// outside edges (perimeter) in rust
o.push(`<path d="M${x0 + 10 * k},${y0} L${x0},${y0} L${x0},${y0 + 6 * k} L${x0 + 10 * k},${y0 + 6 * k}" fill="none" stroke="${C.rust}" stroke-width="5" stroke-linejoin="round"/>`);
o.push(`<path d="M${x0 + 10 * k},${y0} A${3 * k},${3 * k} 0 0 1 ${x0 + 10 * k},${y0 + 6 * k}" fill="none" stroke="${C.rust}" stroke-width="5"/>`);
o.push(dash(x0 + 10 * k, y0, x0 + 10 * k, y0 + 6 * k, '#6c7c86', 3));
o.push(t(x0 + 5 * k, y0 - 14, '10 cm', { size: 19, weight: 700, anchor: 'middle' }));
o.push(t(x0 - 14, y0 + 3 * k + 6, '6 cm', { size: 19, weight: 700, anchor: 'end' }));
o.push(t(x0 + 5 * k, y0 + 6 * k + 28, '10 cm', { size: 19, weight: 700, anchor: 'middle' }));
o.push(t(x0 + 10 * k + 72, y0 + 3 * k + 2, 'semicircle', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
o.push(t(x0 + 10 * k - 8, y0 + 3 * k - 12, 'joined edge', { size: 15, anchor: 'end', fill: C.muted }));
o.push(t(x0 + 10 * k - 8, y0 + 3 * k + 8, '(diameter 6 cm)', { size: 15, anchor: 'end', fill: C.muted }));
o.push(t(x0 + 10 * k + 68, y0 + 3 * k + 28, 'arc = π × 3', { size: 14, anchor: 'middle', fill: C.rust, weight: 700 }));
o.push(`<line x1="700" y1="190" x2="740" y2="190" stroke="${C.rust}" stroke-width="5"/>`, t(750, 196, 'perimeter', { size: 16, weight: 700, fill: C.rust }));
o.push(`<line x1="700" y1="222" x2="740" y2="222" stroke="#6c7c86" stroke-width="3" stroke-dasharray="6 5"/>`, t(750, 228, 'left out', { size: 16, fill: C.muted }));
const n = note(60, 450, 780, [
  '10 cm by 6 cm rectangle with a semicircle of diameter 6 cm on one short side',
  'Area = 60 + ½π × 3² = 60 + 14.1 = 74.1 cm²',
  'Perimeter = 10 + 10 + 6 + π × 3 = 35.4 cm  (the joined diameter is not an outside edge)',
]);
o.push(n.svg);
export const figures = [fig('01-compound-shape', '## Compound shapes with circles',
  svg(W, 450 + n.height + 40, 'A compound shape: area and perimeter', o.join('\n')),
  'A 10 cm by 6 cm rectangle with a semicircle of diameter 6 cm joined to one short side. The outside edges are highlighted and the joined diameter is dashed. Area 60 + 14.1 = 74.1 square centimetres and perimeter 10 + 10 + 6 + π × 3 = 35.4 centimetres.',
  'Compound shape: add the areas, 60 + 14.1 = 74.1 cm², and add only the outside edges, 10 + 10 + 6 + π × 3 = 35.4 cm.')];
