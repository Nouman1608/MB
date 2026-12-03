// Edexcel IGCSE Mathematics A (4MA1) 3.2 D: composite functions fg and gf for f(x) = 4x - 7 and g(x) = x + 2 (the notes' example).
import { assert, C, svg, t, arrow, box, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-function-notation';

const f = (x) => 4 * x - 7, g = (x) => x + 2;
for (const x of [-3, 0, 1, 2.5, 10]) {
  assert.equal(f(g(x)), 4 * x + 1);
  assert.equal(g(f(x)), 4 * x - 5);
}
const o = [];
const rows = [
  { y: 255, head: 'fg(x): do g first, then f', first: ['g', 'x + 2'], second: ['f', '4x − 7'], mid: 'x + 2', out: '4(x + 2) − 7 = 4x + 1', col: C.tealDark, mk: 'ahT', fill: '#dce9e7' },
  { y: 465, head: 'gf(x): do f first, then g', first: ['f', '4x − 7'], second: ['g', 'x + 2'], mid: '4x − 7', out: '(4x − 7) + 2 = 4x − 5', col: C.rust, mk: 'ahR', fill: '#f6e2d6' },
];
o.push(t(450, 140, 'Higher tier only: f(x) = 4x − 7 and g(x) = x + 2', { size: 20, weight: 700, anchor: 'middle' }));
rows.forEach((r) => {
  o.push(t(450, r.y - 62, r.head, { size: 20, weight: 700, anchor: 'middle', fill: r.col }));
  o.push(box(70, r.y, 80, 56, ['x']));
  o.push(arrow(112, r.y, 168, r.y, { color: r.col, marker: r.mk }));
  o.push(box(250, r.y, 150, 64, [`${r.first[0]}(x) = ${r.first[1]}`], { fill: r.fill, edge: r.col, size: 16 }));
  o.push(arrow(328, r.y, 392, r.y, { color: r.col, marker: r.mk }));
  o.push(t(360, r.y - 14, r.mid, { size: 15, weight: 700, anchor: 'middle', fill: r.col }));
  o.push(box(474, r.y, 150, 64, [`${r.second[0]}(x) = ${r.second[1]}`], { fill: r.fill, edge: r.col, size: 16 }));
  o.push(arrow(552, r.y, 618, r.y, { color: r.col, marker: r.mk }));
  o.push(box(760, r.y, 230, 64, [r.out], { fill: '#ffffff', edge: r.col, size: 18 }));
});
o.push(t(450, 550, 'fg is not gf: the function written next to x acts first.', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-composite-machines', '## Composite functions',
  svg(W, 580, 'Composite functions step by step (Higher)', o.join('\n')),
  'Two function machines for f(x) = 4x − 7 and g(x) = x + 2. fg(x): x goes through g then f giving 4(x + 2) − 7 = 4x + 1. gf(x): x goes through f then g giving (4x − 7) + 2 = 4x − 5.',
  'Higher tier only: fg(x) = f(g(x)) = 4x + 1 but gf(x) = g(f(x)) = 4x − 5, so the order matters.')];
