// Cambridge O Level Mathematics 4024 units of measure: 1 m = 100 cm so 1 m² = 100² = 10 000 cm² and 1 m³ = 100³ = 1 000 000 cm³ (notes).
import { assert, C, svg, panel, t, W, fig } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-units-of-measure';
export const notesAfter = '## The rule behind the factors';
export const needles = ['100² = 10 000', '100³ = 1 000 000'];

assert.equal(100 ** 2, 10000); assert.equal(100 ** 3, 1000000);
const o = [];
// length
o.push(t(140, 190, 'Length', { size: 24, weight: 700, anchor: 'middle' }));
o.push(`<line x1="50" y1="330" x2="230" y2="330" stroke="${C.blue}" stroke-width="6" stroke-linecap="round"/>`);
o.push(`<line x1="50" y1="318" x2="50" y2="342" stroke="${C.blue}" stroke-width="4"/><line x1="230" y1="318" x2="230" y2="342" stroke="${C.blue}" stroke-width="4"/>`);
o.push(t(140, 372, '1 m', { size: 22, weight: 700, anchor: 'middle', fill: C.blue }));
o.push(t(140, 480, '1 m = 100 cm', { size: 20, weight: 700, anchor: 'middle' }));
o.push(t(140, 520, 'factor 100', { size: 19, anchor: 'middle', fill: C.blue, weight: 700 }));
// area
const sq = 150, sx = 365, sy = 250;
o.push(t(440, 190, 'Area', { size: 24, weight: 700, anchor: 'middle' }));
o.push(`<rect x="${sx}" y="${sy}" width="${sq}" height="${sq}" fill="${C.rust}" fill-opacity="0.2" stroke="${C.rust}" stroke-width="4"/>`);
o.push(t(440, sy + sq / 2 + 8, '1 m²', { size: 26, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(440, sy + sq + 36, '1 m by 1 m', { size: 17, anchor: 'middle', fill: C.muted }));
o.push(t(440, 480, '1 m² = 100² = 10 000 cm²', { size: 20, weight: 700, anchor: 'middle' }));
o.push(t(440, 520, 'factor 100²', { size: 19, anchor: 'middle', fill: C.rust, weight: 700 }));
// volume: oblique cube
const s = 110, dx = 44, dy = -44, cx0 = 690, cy0 = 270;
const F = [[cx0, cy0 + dy * -1 + 0], [cx0 + s, cy0 + 0 + 0]];
const x0 = 670, y0 = 410; // front face bottom-left
const fr = [[x0, y0], [x0 + s, y0], [x0 + s, y0 - s], [x0, y0 - s]];
const bk = fr.map(([a, b]) => [a + dx, b + dy]);
o.push(t(740, 190, 'Volume', { size: 24, weight: 700, anchor: 'middle' }));
const P = (pts) => pts.map((p) => p[0] + ',' + p[1]).join(' ');
o.push(`<polygon points="${P(fr)}" fill="${C.tealDark}" fill-opacity="0.2" stroke="${C.tealDark}" stroke-width="4" stroke-linejoin="round"/>`);
o.push(`<polygon points="${P([fr[3], fr[2], bk[2], bk[3]])}" fill="${C.tealDark}" fill-opacity="0.12" stroke="${C.tealDark}" stroke-width="4" stroke-linejoin="round"/>`);
o.push(`<polygon points="${P([fr[1], bk[1], bk[2], fr[2]])}" fill="${C.tealDark}" fill-opacity="0.3" stroke="${C.tealDark}" stroke-width="4" stroke-linejoin="round"/>`);
o.push(`<path d="M${fr[0][0]},${fr[0][1]} L${bk[0][0]},${bk[0][1]} L${bk[1][0]},${bk[1][1]} M${bk[0][0]},${bk[0][1]} L${bk[3][0]},${bk[3][1]}" fill="none" stroke="${C.tealDark}" stroke-width="3" stroke-dasharray="7 5"/>`);
o.push(t(740, y0 + 38, '1 m³', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(740, 480, '1 m³ = 100³ = 1 000 000 cm³', { size: 20, weight: 700, anchor: 'middle' }));
o.push(t(740, 520, 'factor 100³', { size: 19, anchor: 'middle', fill: C.tealDark, weight: 700 }));
o.push(panel(60, 560, 780, 100));
o.push(t(90, 600, 'area factor = (length factor)²', { size: 22, weight: 700 }));
o.push(t(90, 636, 'volume factor = (length factor)³      (1 m = 100 cm, so the length factor is 100)', { size: 20 }));
export const figures = [fig('01-length-area-volume-factors', '## Volume',
  svg(W, 700, 'Length, area and volume factors', o.join('\n'), 'Metres to centimetres: the factor is squared for area and cubed for volume'),
  'Three shapes side by side. A line of 1 m is 100 cm, so the factor is 100. A square of 1 m² is 100 squared, 10 000 cm². A cube of 1 m³ is 100 cubed, 1 000 000 cm³. The area factor is the length factor squared and the volume factor is the length factor cubed.',
  '1 m = 100 cm, so 1 m² = 100² = 10 000 cm² and 1 m³ = 100³ = 1 000 000 cm³: the area factor is the length factor squared and the volume factor is the length factor cubed.')];
