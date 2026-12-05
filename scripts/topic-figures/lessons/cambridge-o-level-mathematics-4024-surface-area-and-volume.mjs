// Cambridge O Level Mathematics 4024 surface area and volume: cone r = 6, h = 8, l = 10, V = 96π, total SA = 96π (notes).
import { assert, C, svg, panel, t, rightMark, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-surface-area-and-volume';
export const notesAfter = '## Pythagoras for cones and pyramids';
export const needles = ['r = 6', 'h = 8', '96π'];

const r = 6, h = 8, l = Math.sqrt(r * r + h * h); assert.ok(near(l, 10));
assert.ok(near((1 / 3) * r * r * h, 96)); assert.equal(r * l + r * r, 96);
const s = 26, cx = 230, top = 170, cy = top + h * s, rx = r * s, ry = 40;
assert.ok(near(Math.hypot(rx, cy - top) / s, 10));
const o = [];
o.push(`<path d="M${cx},${top} L${cx - rx},${cy} A${rx},${ry} 0 0 0 ${cx + rx},${cy} Z" fill="${C.cream}" stroke="${C.olive}" stroke-width="4" stroke-linejoin="round"/>`);
o.push(`<path d="M${cx - rx},${cy} A${rx},${ry} 0 0 1 ${cx + rx},${cy}" fill="none" stroke="${C.olive}" stroke-width="3" stroke-dasharray="8 6"/>`);
o.push(`<line x1="${cx}" y1="${top}" x2="${cx}" y2="${cy}" stroke="${C.rust}" stroke-width="3.5" stroke-dasharray="8 6"/>`);
o.push(`<line x1="${cx}" y1="${cy}" x2="${cx + rx}" y2="${cy}" stroke="${C.blue}" stroke-width="3.5" stroke-dasharray="8 6"/>`);
o.push(rightMark([cx, cy], [1, 0], [0, -1], 18));
o.push(t(cx - 14, (top + cy) / 2 + 8, 'h = 8', { size: 22, weight: 700, fill: C.rust, anchor: 'end' }));
o.push(t(cx + rx / 2, cy + 27, 'r = 6', { size: 22, weight: 700, fill: C.blue, anchor: 'middle' }));
o.push(t(cx + rx / 2 + 22, (top + cy) / 2 - 6, 'l = 10', { size: 22, weight: 700, fill: C.tealDark }));
o.push(panel(470, 150, 400, 360));
const rows = [['Cone, r = 6 and h = 8', 700, 21, C.ink], ['l² = r² + h² = 36 + 64 = 100', 400, 19, C.tealDark], ['l = 10', 700, 19, C.tealDark], ['V = ⅓πr²h = ⅓ × π × 36 × 8', 400, 19, C.ink], ['V = 96π', 700, 19, C.rust], ['Total = πrl + πr² = 60π + 36π', 400, 19, C.ink], ['Total surface area = 96π', 700, 19, C.rust]];
const ys = [195, 245, 280, 335, 372, 427, 464];
rows.forEach(([s2, w, sz, f], i) => o.push(t(492, ys[i], s2, { size: sz, weight: w, fill: f })));
export const figures = [fig('01-cone-slant-height', '## Cones',
  svg(W, 560, 'A cone: slant height, volume and surface area', o.join('\n'), 'Cone with r = 6 and h = 8 (side view; the base ellipse is a sketch)'),
  'A cone with radius 6 and vertical height 8 marked by dashed lines, and slant height 10. Pythagoras gives l squared equals 36 plus 64, which is 100, so l is 10. The volume is a third of pi times 36 times 8, which is 96 pi, and the total surface area is 60 pi plus 36 pi, which is 96 pi.',
  'A cone with r = 6 and h = 8 has slant height l = 10, volume 96π and total surface area 96π.')];
