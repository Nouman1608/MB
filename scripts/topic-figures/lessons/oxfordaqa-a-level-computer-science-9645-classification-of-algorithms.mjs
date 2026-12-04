// Growth of log2 n, n^2 and 2^n (notes: "The five classes", second table).
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext } from '../_oxa-cs-helpers.mjs';
export const slug = 'oxfordaqa-a-level-computer-science-9645-classification-of-algorithms';
assert.equal(Math.log2(10).toFixed(1), '3.3'); assert.equal(Math.log2(100).toFixed(1), '6.6'); assert.equal(Math.log2(1000).toFixed(1), '10.0');
assert.equal(10 ** 2, 100); assert.equal(100 ** 2, 10000); assert.equal(1000 ** 2, 1000000);
assert.equal(2 ** 10, 1024); assert.ok(Math.abs(2 ** 100 / 1e30 - 1.27) < 0.01);
const sup = (b, e) => `${b}<tspan dy="-8" font-size="15">${e}</tspan>`;
const colX = [60, 200, 410, 640], colW = [140, 210, 230, 200];
const heads = [['n'], ['log2 n', 'O(log n)'], ['n squared', 'polynomial'], ['2 to the n', 'exponential']];
let b = '';
heads.forEach((h, i) => { b += cell(colX[i], 120, colW[i], 70, h, { size: 18, weight: 700, fill: [C.ink, C.tealDark, C.olive, C.rust][i], edge: C.ink, color: '#ffffff', rx: 0 }); });
const data = [
  ['10', '3.3', '100', '1,024'],
  ['100', '6.6', '10,000', 'about 1.3 x 10^30'],
  ['1,000', '10.0', '1,000,000', 'astronomically large'],
];
data.forEach((r, ri) => {
  const y = 190 + ri * 80;
  r.forEach((txt, ci) => {
    const fill = ci === 0 ? '#ffffff' : [C.tealLight, C.cream, '#f6e3d6'][ci - 1];
    b += cell(colX[ci], y, colW[ci], 80, '', { fill, edge: C.panelEdge, sw: 2, rx: 0 });
    let inner = txt;
    if (txt.includes('^30')) inner = 'about 1.3 x ' + sup('10', '30');
    b += `<text x="${colX[ci] + colW[ci] / 2}" y="${y + 47}" font-size="${txt.length > 16 ? 18 : 22}" font-weight="${ci === 0 ? 700 : 400}" fill="${C.ink}" text-anchor="middle">${inner}</text>`;
  });
});
b += ctext(450, 470, 'Logarithmic growth stays small and polynomial growth climbs steadily,', { size: 18, fill: C.muted });
b += ctext(450, 498, 'while exponential growth is far faster still.', { size: 18, fill: C.muted });
export const figures = [{
  name: '01-growth-of-complexity-classes',
  after: '## 3.13.5.2 Order of complexity',
  svg: svg(W, 530, 'How steps grow with problem size n', b),
  alt: 'A table of steps against problem size n. For n = 10: log2 n is 3.3, n squared is 100 and 2 to the n is 1,024. For n = 100: 6.6, 10,000 and about 1.3 times 10 to the 30. For n = 1,000: 10.0, 1,000,000 and astronomically large.',
  caption: 'Steps needed as n grows: logarithmic, polynomial (n squared) and exponential (2 to the n) growth compared.',
}];
