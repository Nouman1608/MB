import { C, svg, t, arrow } from '../style.mjs';
import { tm, tc, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-number-systems';

// 300 = 256 + 32 + 8 + 4  ->  0000 0001 0010 1100  ->  hex 12C
const places = [32768, 16384, 8192, 4096, 2048, 1024, 512, 256, 128, 64, 32, 16, 8, 4, 2, 1];
const bitsStr = '0000000100101100';
const bits = bitsStr.split('').map(Number);
const total = places.reduce((a, p, i) => a + p * bits[i], 0); // must be 300
if (total !== 300) throw new Error('bad sum ' + total);
const hex = [0, 1, 2, 3].map((n) => parseInt(bitsStr.slice(n * 4, n * 4 + 4), 2).toString(16).toUpperCase()).join('');
if (hex !== '012C') throw new Error('bad hex ' + hex);

let b = '';
b += tc(450, 140, [['Denary 300', { size: 26, weight: 700 }]], {});
b += tc(450, 176, ['300 = 256 + 32 + 8 + 4'], { size: 22 });
const cw = 44, ng = 14, x0 = 48;
const X = (i) => x0 + i * cw + Math.floor(i / 4) * ng;
places.forEach((p, i) => {
  b += t(X(i) + (cw - 3) / 2, 226, String(p), { size: 12, anchor: 'middle', fill: C.muted });
  const one = bits[i] === 1;
  b += `<rect x="${X(i)}" y="236" width="${cw - 3}" height="52" rx="7" fill="${one ? C.mustard : '#ffffff'}" stroke="${C.ink}" stroke-width="2"/>`;
  b += tm(X(i) + (cw - 3) / 2, 271, String(bits[i]), { size: 26, anchor: 'middle', weight: one ? 700 : 400 });
});
b += t(48, 210, 'place values', { size: 15, weight: 700, fill: C.muted });
// nibble brackets and hex digits
[0, 1, 2, 3].forEach((n) => {
  const xa = X(n * 4), xb = X(n * 4 + 3) + cw - 3, cx = (xa + xb) / 2;
  b += `<path d="M${xa} 304 V316 H${xb} V304" fill="none" stroke="${C.tealDark}" stroke-width="3"/>`;
  b += arrow(cx, 318, cx, 362, { color: C.tealDark, marker: 'ahT', w: 3 });
  const h = hex[n];
  b += `<rect x="${cx - 32}" y="368" width="64" height="64" rx="10" fill="${n === 0 ? '#ffffff' : C.cream}" stroke="${n === 0 ? C.panelEdge : C.olive}" stroke-width="3"/>`;
  b += tm(cx, 412, h, { size: 34, anchor: 'middle', weight: 700, fill: n === 0 ? C.muted : C.ink });
  b += t(cx, 458, ['0001', '0010', '1100', '1100'][n] === undefined ? '' : bitsStr.slice(n * 4, n * 4 + 4), { size: 15, anchor: 'middle', fill: C.muted });
});
b += tc(450, 510, [['Hexadecimal 12C', { size: 26, weight: 700 }]], {});
b += tc(450, 546, ['Split into nibbles of 4 bits from the right; each nibble is one hex digit.'], { size: 17, fill: C.muted });

export const figures = [{
  name: '01-denary-binary-hex',
  after: '## Conversions',
  svg: svg(W, 590, 'Denary to binary to hexadecimal', b, 'Worked example'),
  alt: 'Denary 300 equals 256 plus 32 plus 8 plus 4. In 16-bit binary it is 0000 0001 0010 1100, with 1s under the place values 256, 32, 8 and 4. Splitting into nibbles from the right gives 0001, 0010 and 1100, which are the hex digits 1, 2 and C, so denary 300 is hexadecimal 12C.',
  caption: 'Denary 300 as 16-bit binary, then grouped into nibbles to give hexadecimal 12C.',
}];
