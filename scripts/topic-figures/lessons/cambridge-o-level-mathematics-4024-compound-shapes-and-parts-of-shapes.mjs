// Cambridge O Level Mathematics 4024 5.5 Compound shapes and parts of shapes: frustum = big cone R = 6, H = 12 minus small cone r = 3, h = 6 (notes).
import { assert, C, svg, panel, t, poly, line, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-compound-shapes-and-parts-of-shapes';
export const notesAfter = '## Frustum method';
export const needles = ['126', '144'];

const R = 6, H = 12, r = 3, h = 6;
assert.ok(near(r / R, h / H));
const big = (1 / 3) * R * R * H, small = (1 / 3) * r * r * h; // in units of pi
assert.equal(big, 144); assert.equal(small, 18); assert.equal(big - small, 126);
assert.ok(Math.abs(126 * Math.PI - 395.84) < 0.01); assert.equal(Math.round(126 * Math.PI), 396);
const s = 24, cx = 290, base = 420;
const apex = [cx, base - H * s];
const bl = [cx - R * s, base], br = [cx + R * s, base];
const tl = [cx - r * s, base - (H - h) * s], tr = [cx + r * s, base - (H - h) * s];
assert.ok(near(R * (1 - (H - h) / H), r));
const tick = (x, y1, y2) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${C.ink}" stroke-width="2.5"/><line x1="${x - 8}" y1="${y1}" x2="${x + 8}" y2="${y1}" stroke="${C.ink}" stroke-width="2.5"/><line x1="${x - 8}" y1="${y2}" x2="${x + 8}" y2="${y2}" stroke="${C.ink}" stroke-width="2.5"/>`;
const o = [];
o.push(poly([apex, tr, tl], '#ffffff', C.muted, 3));
o.push(poly([tl, tr, br, bl], C.tealLight, C.ink, 4));
o.push(`<path d="M${tl[0]},${tl[1]} L${tr[0]},${tr[1]}" stroke="${C.ink}" stroke-width="4" fill="none"/>`);
o.push(t(tr[0] + 22, tl[1] - 70, 'small cone', { size: 17, fill: C.muted }));
o.push(t(tr[0] + 22, tl[1] - 48, '(removed)', { size: 17, fill: C.muted }));
o.push(t(cx, base - 40, 'frustum', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
// radii drawn on the flat faces
o.push(line(cx, base, br[0], base, C.rust, 5));
o.push(t(cx + (R * s) / 2, base + 34, 'R = 6', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(line(cx, tl[1], tr[0], tl[1], C.rust, 5));
o.push(t(cx + (r * s) / 2, tl[1] + 30, 'r = 3', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
const dx = cx + R * s + 50;
o.push(tick(dx, apex[1], base));
o.push(t(dx + 14, (apex[1] + base) / 2 + 7, 'H = 12', { size: 20, weight: 700 }));
const dx2 = cx - R * s - 50;
o.push(tick(dx2, apex[1], tl[1]));
o.push(t(dx2 - 12, (apex[1] + tl[1]) / 2 + 7, 'h = 6', { size: 20, weight: 700, anchor: 'end' }));
o.push(panel(590, 170, 290, 290));
const rows = [['Frustum volume', 700, 21, C.ink], ['= big cone − small cone', 400, 19, C.ink], ['Big: ⅓π × 6² × 12 = 144π', 400, 19, C.ink], ['Small: ⅓π × 3² × 6 = 18π', 400, 19, C.ink], ['V = 144π − 18π = 126π', 700, 19, C.tealDark], ['≈ 396', 700, 21, C.tealDark]];
rows.forEach(([txt, w, sz, f], i) => o.push(t(610, 215 + i * 43, txt, { size: sz, weight: w, fill: f })));
export const figures = [fig('01-frustum-volume', '## Frustums',
  svg(W, 520, 'Frustum: big cone minus small cone', o.join('\n'), 'Cone R = 6, H = 12 with a cone r = 3, h = 6 removed'),
  'A cone of base radius 6 and height 12 with its top cut off by a plane parallel to the base. The removed small cone has radius 3 and height 6. The frustum volume is 144 pi minus 18 pi, which is 126 pi, about 396.',
  'Frustum = big cone − small cone: V = 144π − 18π = 126π ≈ 396, for a cone R = 6, H = 12 with a cone r = 3, h = 6 removed.')];
