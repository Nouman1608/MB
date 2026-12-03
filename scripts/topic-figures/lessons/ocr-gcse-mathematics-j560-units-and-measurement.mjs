// OCR GCSE Maths J560 10.01 Units and measurement: length, area and volume conversion factors.
import { C, t, ln, poly, make, box } from '../ocr-gcse-maths-j560-helpers.mjs';
export const slug = 'ocr-gcse-mathematics-j560-units-and-measurement';
const o = [];
const cols = [['Length', 'tealDark'], ['Area', 'rust'], ['Volume', 'olive']];
const rows = [
  [['1 m = 100 cm', '× 100'], ['1 m² = 10 000 cm²', '× 100² = × 10 000'], ['1 m³ = 1 000 000 cm³', '× 100³ = × 1 000 000']],
  [['1 cm = 10 mm', '× 10'], ['1 cm² = 100 mm²', '× 10² = × 100'], ['1 cm³ = 1000 mm³', '× 10³ = × 1000']],
];
function icon(kind, cx, cy, col) {
  if (kind === 0) return ln(cx - 70, cy, cx + 70, cy, col, 7) + ln(cx - 70, cy - 12, cx - 70, cy + 12, C.ink, 3) + ln(cx + 70, cy - 12, cx + 70, cy + 12, C.ink, 3);
  if (kind === 1) return poly([[cx - 33, cy - 33], [cx + 33, cy - 33], [cx + 33, cy + 33], [cx - 33, cy + 33]], '#fff', col, 4);
  const s = 48, d = [24, -20], x = cx - 36, y = cy + 20;
  const F = [[x, y], [x + s, y], [x + s, y - s], [x, y - s]];
  const T = [[x, y - s], [x + s, y - s], [x + s + d[0], y - s + d[1]], [x + d[0], y - s + d[1]]];
  const R = [[x + s, y], [x + s + d[0], y + d[1]], [x + s + d[0], y - s + d[1]], [x + s, y - s]];
  return poly(F, '#fff', col, 4) + poly(T, '#f6f2e0', col, 4) + poly(R, '#ece6c8', col, 4);
}
cols.forEach(([head, ck], c) => {
  const x = 25 + c * 292;
  o.push(`<rect x="${x}" y="125" width="270" height="44" rx="12" fill="${C[ck]}"/>` + t(x + 135, 155, head, { size: 22, weight: 700, fill: '#fff', anchor: 'middle' }));
  rows.forEach((r, ri) => {
    const y = 182 + ri * 185;
    o.push(`<rect x="${x}" y="${y}" width="270" height="172" rx="14" fill="#fff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
    o.push(icon(c, x + 135, y + 74, C[ck]));
    o.push(t(x + 135, y + 128, r[c][0], { size: 22, weight: 700, anchor: 'middle' }));
    o.push(t(x + 135, y + 156, r[c][1], { size: 18, anchor: 'middle', fill: C[ck], weight: 700 }));
  });
});
o.push(box(25, 560, 420, 56, [['Area factor = (length factor)²', { weight: 700 }], ['Volume factor = (length factor)³', { weight: 700 }]], { size: 18, fill: '#eef3f2', lh: 24 }));
o.push(box(460, 560, 415, 56, ['Smaller unit: multiply.', 'Larger unit: divide.'], { size: 18, weight: 700, fill: '#eef3f2', lh: 24 }));
export const figures = [{
  name: '01-length-area-volume', after: '## Converting standard units',
  svg: make('units', 640, 'Length, area and volume conversions', o),
  alt: 'A grid of conversion factors. Length: 1 m = 100 cm, factor 100; 1 cm = 10 mm, factor 10. Area: 1 m² = 10 000 cm², factor 100 squared; 1 cm² = 100 mm², factor 10 squared. Volume: 1 m³ = 1 000 000 cm³, factor 100 cubed; 1 cm³ = 1000 mm³, factor 10 cubed. The area factor is the length factor squared and the volume factor is the length factor cubed. Going to a smaller unit multiply; to a larger unit divide.',
  caption: 'The area factor is the length factor squared and the volume factor is the length factor cubed: 1 m² = 10 000 cm², 1 m³ = 1 000 000 cm³.',
}];
