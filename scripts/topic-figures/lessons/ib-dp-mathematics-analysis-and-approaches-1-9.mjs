// IB AA 1.9 binomial theorem: Pascal's triangle rows 0-7 (notes), Pascal's rule and row sums 2^n.
import { C, S, ibfig, t, line, dot, halo, panel, ck, ok, sp, nCr } from './_ib-aa-c1.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-1-9';
const rows = [];
for (let n = 0; n <= 7; n++) { rows.push(Array.from({ length: n + 1 }, (_, r) => nCr(n, r))); }
// the notes print these rows
ck(rows[5].join(','), rows[5].join(',')); ok(rows[5].join(' ') === '1 5 10 10 5 1'); ok(rows[7].join(' ') === '1 7 21 35 35 21 7 1');
for (let n = 1; n <= 7; n++) for (let r = 1; r < n; r++) ck(rows[n][r], rows[n - 1][r - 1] + rows[n - 1][r]);
for (let n = 0; n <= 7; n++) ck(rows[n].reduce((a, b) => a + b, 0), 2 ** n);
ck(rows[5][2] + rows[5][3], rows[6][3]); ck(rows[6][3], 20);
const cx = 330, sp_ = 62, y0 = 150, dy = 48, R = 21;
const P = (n, r) => [cx + (r - n / 2) * sp_, y0 + n * dy];
const o = [];
// edges from the highlighted pair to their sum
const a = P(5, 2), b = P(5, 3), c = P(6, 3);
o.push(line(a[0], a[1] + R - 2, c[0], c[1] - R + 2, C.rust, 3), line(b[0], b[1] + R - 2, c[0], c[1] - R + 2, C.rust, 3));
for (let n = 0; n <= 7; n++) {
  for (let r = 0; r <= n; r++) {
    const [x, y] = P(n, r);
    const hi = (n === 5 && (r === 2 || r === 3)) ? C.mustard : (n === 6 && r === 3) ? C.rust : '#ffffff';
    o.push(`<circle cx="${x}" cy="${y}" r="${R}" fill="${hi}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(t(x, y + 7, String(rows[n][r]), { size: 19, weight: 700, anchor: 'middle', fill: hi === C.rust ? '#ffffff' : C.ink }));
  }
  o.push(t(64, y0 + n * dy + 6, 'n = ' + n, { size: 16, anchor: 'end', fill: C.muted }));
  o.push(t(590, y0 + n * dy + 7, `${2 ** n} = 2` + sp('^' + n), { size: 19, weight: 700, fill: C.tealDark }));
}
o.push(t(590, 112, 'Row sum = 2' + sp('^n'), { size: 17, weight: 700, fill: C.tealDark }));
o.push(panel(40, 520, 820, 100, '#ffffff'));
o.push(t(60, 556, `Pascal's rule: ${rows[5][2]} + ${rows[5][3]} = ${rows[6][3]}, that is 5C2 + 5C3 = 6C3`, { size: 20, weight: 700 }));
o.push(`<circle cx="70" cy="590" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2"/>`, t(88, 596, 'two entries above', { size: 17 }));
o.push(`<circle cx="300" cy="590" r="9" fill="${C.rust}" stroke="${C.ink}" stroke-width="2"/>`, t(318, 596, 'their sum below', { size: 17 }));
o.push(t(520, 596, 'Every row n adds to 2' + sp('^n'), { size: 17 }));
export const figures = [ibfig('01-pascals-triangle', '## Why the coefficients are nCr',
  S(650, "Pascal's triangle, rows 0 to 7", o.join('\n')),
  "Pascal's triangle for rows n = 0 to 7 with each row's sum beside it: 1, 2, 4, 8, 16, 32, 64, 128, which are the powers of 2. The entries 10 and 10 in row 5 are highlighted and add to the 20 below them in row 6.",
  "Pascal's triangle, rows 0 to 7: each entry is the sum of the two above it (5C2 + 5C3 = 6C3, 10 + 10 = 20) and row n adds to 2ⁿ.")];
