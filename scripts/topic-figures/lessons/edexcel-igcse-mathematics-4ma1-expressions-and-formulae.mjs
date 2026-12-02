// Edexcel IGCSE Mathematics A (4MA1) 2.3 F: changing the subject by undoing operations in reverse order (v = u + at, notes' example).
import { assert, C, svg, t, arrow, box, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-expressions-and-formulae';

// check the notes' numbers: u = 2, a = 3, t = 4 gives v = 14, and (v - u)/a = 4
const u = 2, a = 3, tt = 4;
const v = u + a * tt;
assert.equal(v, 14);
assert.equal((v - u) / a, tt);
const o = [];
const xs = [150, 450, 750], by = [220, 400];
// forward row
o.push(t(450, 150, 'Build v = u + at from t', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(box(xs[0], by[0], 170, 66, ['t']), box(xs[1], by[0], 170, 66, ['at']), box(xs[2], by[0], 170, 66, ['v = u + at']));
o.push(arrow(xs[0] + 90, by[0], xs[1] - 92, by[0], { color: C.tealDark, marker: 'ahT' }), arrow(xs[1] + 90, by[0], xs[2] - 92, by[0], { color: C.tealDark, marker: 'ahT' }));
o.push(t((xs[0] + xs[1]) / 2, by[0] - 16, '× a', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }), t((xs[1] + xs[2]) / 2, by[0] - 16, '+ u', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
// backward row
o.push(t(450, 330, 'Undo it in reverse order to make t the subject', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(box(xs[2], by[1], 170, 66, ['v']), box(xs[1], by[1], 170, 66, ['v − u']), box(xs[0], by[1], 190, 66, ['t = (v − u)/a'], { fill: '#f6e2d6', edge: C.rust }));
o.push(arrow(xs[2] - 90, by[1], xs[1] + 92, by[1], { color: C.rust, marker: 'ahR' }), arrow(xs[1] - 90, by[1], xs[0] + 102, by[1], { color: C.rust, marker: 'ahR' }));
o.push(t((xs[1] + xs[2]) / 2, by[1] - 16, '− u', { size: 22, weight: 700, anchor: 'middle', fill: C.rust }), t((xs[0] + xs[1]) / 2 + 6, by[1] - 16, '÷ a', { size: 22, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(450, 490, 'Check with easy numbers: u = 2, a = 3, t = 4 gives v = 14.', { size: 18, anchor: 'middle' }));
o.push(t(450, 520, '(14 − 2)/3 = 4, which is the t we started with.', { size: 18, anchor: 'middle', weight: 700, fill: C.tealDark }));
export const figures = [fig('01-undo-in-reverse-order', '## Changing the subject: subject appears once (2.3 F)',
  svg(W, 560, 'Changing the subject: undo in reverse order', o.join('\n')),
  'A forward flow t, multiply by a, add u, giving v = u + at, and a backward flow v, subtract u, divide by a, giving t = (v − u)/a, with the check u = 2, a = 3, t = 4 giving v = 14.',
  'To change the subject, undo the operations in reverse order: v = u + at becomes t = (v − u)/a, checked with u = 2, a = 3, t = 4, v = 14.')];
