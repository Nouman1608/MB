// foldl against foldr with (-) (revision notes, "map, filter and folds").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-writing-functional-programs';
const xs = [1, 2, 3, 4];
const foldl = (f, z, a) => a.reduce(f, z);
const foldr = (f, z, a) => a.reduceRight((acc, x) => f(x, acc), z);
assert.equal(foldl((a, b) => a - b, 0, xs), -10); assert.equal(foldr((a, b) => a - b, 0, xs), -2);
const lSteps = []; { let acc = 0; for (const x of xs) { lSteps.push(`${acc} - ${x} = ${acc - x}`); acc -= x; } }
const rSteps = []; { let acc = 0; for (const x of [...xs].reverse()) { rSteps.push(`${x} - ${acc < 0 ? `(${acc})` : acc} = ${x - acc}`); acc = x - acc; } }
assert.deepEqual(lSteps, ['0 - 1 = -1', '-1 - 2 = -3', '-3 - 3 = -6', '-6 - 4 = -10']);
assert.deepEqual(rSteps, ['4 - 0 = 4', '3 - 4 = -1', '2 - (-1) = 3', '1 - 3 = -2']);
const panel = (x, head, dir, expr, steps, res) => {
  let s = cell(x, 130, 410, 400, [], { fill: '#ffffff', edge: C.panelEdge, rx: 14 });
  s += ctext(x + 205, 172, head, { size: 20, weight: 700 }) + ctext(x + 205, 202, dir, { size: 17, fill: C.muted });
  s += ctext(x + 205, 258, expr, { size: 21, weight: 700, fill: C.tealDark });
  s += ctext(x + 205, 296, 'evaluated step by step:', { size: 16, fill: C.muted });
  steps.forEach((l, i) => { s += ctext(x + 205, 340 + i * 38, l, { size: 20 }); });
  s += ctext(x + 205, 508, `result: ${res}`, { size: 22, weight: 700, fill: C.rust });
  return s;
};
let body = panel(30, 'foldl (-) 0 [1, 2, 3, 4]', 'works from the left', '(((0 - 1) - 2) - 3) - 4', lSteps, -10);
body += panel(460, 'foldr (-) 0 [1, 2, 3, 4]', 'works from the right', '1 - (2 - (3 - (4 - 0)))', rSteps, -2);
body += ctext(450, 575, 'For - the two folds differ, so write out the bracketed expansion.', { size: 19, weight: 700, fill: C.tealDark });
export const figures = [{
  name: '01-foldl-v-foldr',
  after: '## The folds: foldl and foldr',
  svg: svg(W, 610, 'foldl and foldr with subtraction', body),
  alt: 'Two panels. foldl (-) 0 [1, 2, 3, 4] works from the left: (((0 - 1) - 2) - 3) - 4, giving 0 - 1 = -1, -1 - 2 = -3, -3 - 3 = -6, -6 - 4 = -10, so the result is -10. foldr (-) 0 [1, 2, 3, 4] works from the right: 1 - (2 - (3 - (4 - 0))), giving 4 - 0 = 4, 3 - 4 = -1, 2 - (-1) = 3, 1 - 3 = -2, so the result is -2.',
  caption: 'With subtraction the folds differ: foldl (-) 0 [1, 2, 3, 4] is -10 but foldr (-) 0 [1, 2, 3, 4] is -2.',
}];
