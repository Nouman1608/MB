// Cambridge O Level Mathematics 4024 symmetry: regular polygons with n lines of symmetry and rotational order n (notes table).
import { assert, C, svg, t, panel, rad, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-symmetry';
export const notesAfter = '## Plane shapes at a glance';
export const needles = ['Equilateral triangle', 'Regular hexagon'];

const shapes = [[3, 'Equilateral triangle'], [4, 'Square'], [5, 'Regular pentagon'], [6, 'Regular hexagon']];
const R = 78, o = [];
const centres = [[230, 240], [670, 240], [230, 540], [670, 540]];
shapes.forEach(([n, name], idx) => {
  const [cx, cy] = centres[idx];
  const start = n % 2 === 1 ? 90 : 90 + 180 / n; // apex up for odd n, flat top for even n
  const pt = (a, rr) => [cx + rr * Math.cos(rad(a)), cy - rr * Math.sin(rad(a))];
  const verts = Array.from({ length: n }, (_, j) => pt(start + (360 * j) / n, R));
  // all n lines of symmetry pass through the centre at start + k*180/n
  const lines = Array.from({ length: n }, (_, k) => start + (180 * k) / n);
  assert.equal(new Set(lines.map((a) => ((a % 180) + 180) % 180).map((a) => a.toFixed(6))).size, n);
  o.push(`<path d="M${verts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' L')} Z" fill="${C.cream}" stroke="${C.olive}" stroke-width="4" stroke-linejoin="round"/>`);
  lines.forEach((a) => { const p1 = pt(a, R + 16), p2 = pt(a + 180, R + 16); o.push(`<line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="${C.rust}" stroke-width="2.5" stroke-dasharray="7 5"/>`); });
  o.push(`<circle cx="${cx}" cy="${cy}" r="5" fill="${C.ink}"/>`);
  o.push(t(cx, cy + R + 52, name, { size: 21, weight: 700, anchor: 'middle' }));
  o.push(t(cx, cy + R + 82, `${n} lines, order ${n}`, { size: 20, anchor: 'middle', fill: C.tealDark, weight: 700 }));
  o.push(t(cx, cy + R + 108, `smallest turn 360° ÷ ${n} = ${+(360 / n).toFixed(1)}°`, { size: 17, anchor: 'middle', fill: C.muted }));
  assert.ok(near(360 / n * n, 360));
});
o.push(`<line x1="330" y1="765" x2="372" y2="765" stroke="${C.rust}" stroke-width="2.5" stroke-dasharray="7 5"/>`);
o.push(t(382, 771, 'dashed line = line of symmetry', { size: 17, fill: C.ink }));
export const figures = [fig('01-regular-polygons', '## Regular polygons',
  svg(W, 800, 'Lines of symmetry and rotational order', o.join('\n'), 'A regular polygon with n sides has n lines of symmetry and order n'),
  'Four regular polygons with their lines of symmetry drawn as dashed lines: an equilateral triangle with 3 lines and order 3, a square with 4 lines and order 4, a regular pentagon with 5 lines and order 5, and a regular hexagon with 6 lines and order 6.',
  'A regular polygon with n sides has n lines of symmetry and rotational order n: triangle 3, square 4, pentagon 5, hexagon 6.')];
