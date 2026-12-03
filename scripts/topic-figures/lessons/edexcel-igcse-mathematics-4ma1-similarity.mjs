// Edexcel IGCSE Mathematics A (4MA1) 4.11 (Higher): lengths 2 : 3 give areas 4 : 9 and volumes 8 : 27 (the notes' first table row).
import { assert, C, svg, t, line, poly, rect, panel, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-similarity';

assert.deepEqual([2 ** 2, 3 ** 2], [4, 9]);
assert.deepEqual([2 ** 3, 3 ** 3], [8, 27]);
const u = 26;
const o = [];
const cols = [{ x: 20, head: 'Lengths', ratio: '2 : 3', how: 'factor k' }, { x: 315, head: 'Areas', ratio: '4 : 9', how: 'factor k²' }, { x: 610, head: 'Volumes', ratio: '8 : 27', how: 'factor k³' }];
cols.forEach((c) => { o.push(panel(c.x, 120, 270, 360)); o.push(t(c.x + 135, 156, c.head, { size: 24, weight: 700, anchor: 'middle', fill: C.tealDark })); });
// lengths: segments of 2 and 3 units, with unit ticks
const seg = (x, y, n, col) => { let s = line(x, y, x + n * u, y, col, 6); for (let i = 0; i <= n; i++) s += line(x + i * u, y - 8, x + i * u, y + 8, col, 3); return s; };
o.push(seg(55, 310, 2, C.tealDark), seg(150, 310, 3, C.olive));
o.push(t(55 + u, 362, '2', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }), t(150 + 1.5 * u, 362, '3', { size: 20, weight: 700, anchor: 'middle', fill: C.olive }));
// areas: grids of 2x2 and 3x3 unit squares
const grid = (x, y, n, fill) => { let s = rect(x, y, n * u, n * u, fill, C.ink, 3); for (let i = 1; i < n; i++) s += line(x + i * u, y, x + i * u, y + n * u, C.ink, 1.5) + line(x, y + i * u, x + n * u, y + i * u, C.ink, 1.5); return s; };
o.push(grid(345, 278, 2, C.tealLight), grid(435, 252, 3, C.cream));
o.push(t(345 + u, 362, '4 squares', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }), t(435 + 1.5 * u, 362, '9 squares', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
// volumes: cubes of 2x2x2 and 3x3x3 unit cubes (oblique drawing, half-size depth)
function cube(x, y, n, fill) {
  const s = n * u, d = n * u * 0.45;
  let out = poly([[x, y], [x + s, y], [x + s + d, y - d], [x + d, y - d]], '#ffffff', C.ink, 3) + poly([[x + s, y], [x + s + d, y - d], [x + s + d, y + s - d], [x + s, y + s]], fill, C.ink, 3) + rect(x, y, s, s, fill, C.ink, 3);
  for (let i = 1; i < n; i++) {
    const a = i * u, e = i * u * 0.45;
    out += line(x + a, y, x + a, y + s, C.ink, 1.5) + line(x, y + a, x + s, y + a, C.ink, 1.5);
    out += line(x + a, y, x + a + d, y - d, C.ink, 1.5) + line(x + s + e, y - e, x + s + e, y + s - e, C.ink, 1.5) + line(x + s, y + a, x + s + d, y + a - d, C.ink, 1.5) + line(x + d * 0 + e, y - e, x + s + e, y - e, C.ink, 1.5);
  }
  return out;
}
o.push(cube(630, 278, 2, C.tealLight), cube(725, 252, 3, C.cream));
o.push(t(630 + u + 12, 362, '8 cubes', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }), t(725 + 1.5 * u + 17, 362, '27 cubes', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
cols.forEach((c) => { o.push(t(c.x + 135, 418, c.ratio, { size: 30, weight: 700, anchor: 'middle', fill: C.rust })); o.push(t(c.x + 135, 450, c.how, { size: 17, anchor: 'middle', fill: C.muted })); });
o.push(t(450, 520, 'Higher tier only. If the length scale factor is k: areas scale by k², volumes by k³.', { size: 18, weight: 700, anchor: 'middle' }));
o.push(t(450, 548, 'Take a square root for an area ratio and a cube root for a volume ratio to get back to lengths.', { size: 16, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-length-area-volume-ratios', '## Area and volume of similar figures (Higher tier only)',
  svg(W, 580, 'Similar figures: lengths, areas and volumes (Higher)', o.join('\n')),
  'For similar figures with lengths in the ratio 2 : 3: two line segments of 2 and 3 units, two squares of 4 and 9 unit squares giving areas 4 : 9, and two cubes of 8 and 27 unit cubes giving volumes 8 : 27.',
  'Higher tier only: lengths 2 : 3 give areas 4 : 9 (k²) and volumes 8 : 27 (k³).')];
