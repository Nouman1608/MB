// Cambridge O Level Mathematics 4024 1.7 Indices II: solving 27^x = 9^(x+2) with a common base of 3 (notes table).
import { assert, C, svg, panel, t, arrow, pw, W, fig } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-indices-ii';
export const notesAfter = '## Solving index equations';
export const needles = ['27^x = 9^(x+2)', 'x = 4'];

// 27 = 3^3, 9 = 3^2: 3^(3x) = 3^(2(x + 2)); 3x = 2x + 4; x = 4
assert.equal(3 ** 3, 27); assert.equal(3 ** 2, 9);
const sol = 4;
assert.equal(27 ** sol, 9 ** (sol + 2));
assert.equal(3 * sol, 2 * sol + 4);
const o = [];
const cx = 330;
const stepBox = (y, parts, label, o2 = {}) => {
  o.push(`<rect x="${cx - 230}" y="${y - 38}" width="460" height="76" rx="12" fill="${o2.fill || '#ffffff'}" stroke="${o2.edge || C.panelEdge}" stroke-width="2.5"/>`);
  o.push(pw(cx, y + 9, parts, { size: 30, weight: 700, anchor: 'middle' }).svg);
  if (label) { o.push(t(cx + 250, y - 6, label[0], { size: 19, weight: 700, fill: C.tealDark })); o.push(t(cx + 250, y + 20, label[1], { size: 18 })); }
};
stepBox(165, [['27', 'x'], ' = ', ['9', 'x+2']], ['Start', 'equation to solve']);
o.push(arrow(cx, 205, cx, 252, { color: C.tealDark, w: 3.5, marker: 'ahT' }));
stepBox(290, [['(3', '3'], [')', 'x'], ' = ', ['(3', '2'], [')', 'x+2']], ['1. Common base 3', '27 = 3³ and 9 = 3²']);
o.push(arrow(cx, 330, cx, 377, { color: C.tealDark, w: 3.5, marker: 'ahT' }));
stepBox(415, ['3x = 2x + 4'], ['2. Equate the indices', '(power of a power: multiply)']);
o.push(arrow(cx, 455, cx, 502, { color: C.tealDark, w: 3.5, marker: 'ahT' }));
stepBox(540, ['x = 4'], ['3. Solve', 'then check by substitution'], { fill: C.cream, edge: C.olive });
export const figures = [fig('01-index-equation', '## Solving equations with unknown indices',
  svg(W, 610, 'Solving an index equation', o.join('\n'), 'Write both sides as powers of one base'),
  'Steps to solve 27 to the power x equals 9 to the power x plus 2. Write 27 as 3 cubed and 9 as 3 squared, equate the indices to get 3x equals 2x plus 4, and solve to get x equals 4.',
  'Solving 27^x = 9^(x+2): use the common base 3, so 3x = 2x + 4 and x = 4.')];
