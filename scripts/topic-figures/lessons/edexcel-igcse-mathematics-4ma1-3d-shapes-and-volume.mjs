// Edexcel IGCSE Mathematics A (4MA1) 4.10: the cone worked values printed in the revision notes (r = 5, h = 12).
import { assert, C, svg, t, line, dash, rect, note, f2, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-3d-shapes-and-volume';

const r = 5, h = 12, l = 13;
assert.equal(r * r + h * h, l * l);
assert.ok(Math.abs((Math.PI * r * r * h) / 3 - 100 * Math.PI) < 1e-9);
const k = 22, cx = 230, baseY = 470, apexY = baseY - h * k, R = r * k, ry = 34;
assert.equal(f2(Math.hypot(R, h * k)), l * k);
const o = [];
o.push(`<polygon points="${cx},${apexY} ${cx - R},${baseY} ${cx + R},${baseY}" fill="#dce9e7" stroke="none"/>`);
o.push(`<path d="M${cx - R},${baseY} A${R},${ry} 0 0 0 ${cx + R},${baseY}" fill="#dce9e7" stroke="#1e2a44" stroke-width="3"/>`);
o.push(`<path d="M${cx - R},${baseY} A${R},${ry} 0 0 1 ${cx + R},${baseY}" fill="none" stroke="#1e2a44" stroke-width="2.5" stroke-dasharray="6 6"/>`);
o.push(line(cx, apexY, cx - R, baseY), line(cx, apexY, cx + R, baseY));
o.push(dash(cx, apexY, cx, baseY, C.rust, 3), dash(cx, baseY, cx + R, baseY, C.tealDark, 3));
const my = (apexY + baseY) / 2;
o.push(rect(cx - 70, baseY - 112, 62, 28, '#f4f6f6', '#f4f6f6', 1, 6) + t(cx - 39, baseY - 91, 'h = 12', { size: 18, weight: 700, fill: C.rust, anchor: 'middle' }));
o.push(t(cx + R / 2, baseY + 24, 'r = 5', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' }));
o.push(t(cx + R / 2 + 22, my - 8, 'l = 13', { size: 18, weight: 700, anchor: 'start' }));
const n = note(470, 150, 400, [
  'Cone, r = 5, h = 12 (Higher tier only)',
  'Slant height: l² = r² + h² = 25 + 144 = 169',
  ['so l = 13', { weight: 700, fill: C.tealDark }],
  'Volume = ⅓πr²h = 100π = 314 cm³',
  'Curved area = πrl = 65π = 204 cm²',
  'Total area = πrl + πr² = 90π = 283 cm²',
]);
o.push(n.svg);
o.push(t(470, 150 + n.height + 34, 'Use the slant height l in πrl,', { size: 16, fill: C.muted }));
o.push(t(470, 150 + n.height + 58, 'and the vertical height h in ⅓πr²h.', { size: 16, fill: C.muted }));
export const figures = [fig('01-cone-slant-height', '## Cones and spheres (Higher tier only)',
  svg(W, 560, 'A right circular cone: r, h and l', o.join('\n')),
  'A cone with radius 5, vertical height 12 and slant height 13, with the volume, curved area and total area formulae and values.',
  'Cone with r = 5 and h = 12 (Higher tier only): l = 13, volume 100π ≈ 314 cm³, curved area 65π ≈ 204 cm², total area 90π ≈ 283 cm².')];
