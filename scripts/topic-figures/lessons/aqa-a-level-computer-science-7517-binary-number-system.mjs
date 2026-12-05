// Two's complement worked examples from the revision notes (4.5.4). Bit strings are computed, then checked against the notes.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, arr, W, bitRow, cell } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-binary-number-system';
export const keys = ['00101101', '11010010', '11010011', '10110100', '76'];

const pos = (45).toString(2).padStart(8, '0');
const inv = [...pos].map((c) => (c === '1' ? '0' : '1')).join('');
const neg = ((parseInt(inv, 2) + 1) & 255).toString(2).padStart(8, '0');
assert.equal(pos, '00101101'); assert.equal(inv, '11010010'); assert.equal(neg, '11010011');
assert.equal(parseInt(neg, 2) - 256, -45);
const read = '10110100';
const pv = [-128, 64, 32, 16, 8, 4, 2, 1];
const val = [...read].reduce((s, c, i) => s + (c === '1' ? pv[i] : 0), 0);
assert.equal(val, -76);

const mk = (str, fill) => bitRow(330, 0, str, { cw: 44, h: 44, size: 21, fills: () => fill });
let b = panel(30, 108, 840, 232);
b += t(60, 146, 'Make a negative number: −45', { size: 20, weight: 700 });
const rowsA = [['Write the positive value 45', pos], ['Invert the bits', inv], ['Add 1: this is −45', neg]];
rowsA.forEach(([lab, bits], i) => {
  const y = 170 + i * 52;
  b += t(60, y + 29, lab, { size: 18 });
  b += `<g transform="translate(0,${y})">${bitRow(430, 0, bits, { cw: 44, h: 44, size: 21, fills: (j, ch) => (i === 2 ? C.cream : '#ffffff') })}</g>`;
});
b += panel(30, 360, 840, 250);
b += t(60, 398, `Read a two's complement number: ${read}`, { size: 20, weight: 700 });
b += t(60, 456, 'Place value', { size: 17, fill: C.muted });
pv.forEach((v, i) => { b += cell(260 + i * 68, 430, 68, 42, v < 0 ? '−128' : String(v), { size: 19, weight: 700, rx: 0, sw: 2, fill: v < 0 ? '#f3d5c4' : C.tealLight }); });
b += t(60, 508, 'Bit', { size: 17, fill: C.muted });
[...read].forEach((c, i) => { b += cell(260 + i * 68, 482, 68, 42, c, { size: 21, weight: 700, rx: 0, sw: 2, fill: c === '1' ? C.cream : '#ffffff' }); });
b += ctext(450, 570, 'Add the place values of the 1 bits: −128 + 32 + 16 + 4 = −76', { size: 20, weight: 700 });
export const figures = [{
  name: '01-twos-complement-examples',
  after: "## Signed binary: two's complement",
  svg: svg(W, 640, "Two's complement: make and read", b),
  alt: "Two worked examples. To make −45: write 45 as 00101101, invert the bits to get 11010010, add 1 to get 11010011. To read 10110100: the place values are −128, 64, 32, 16, 8, 4, 2, 1, so the 1 bits give −128 + 32 + 16 + 4 = −76.",
  caption: "Two's complement in 8 bits: −45 is 11010011, and 10110100 is −76.",
}];
