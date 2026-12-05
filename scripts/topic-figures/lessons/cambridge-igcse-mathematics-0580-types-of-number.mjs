// Cambridge IGCSE Mathematics 0580 types of number: the notes' HCF and LCM from prime factors (288 and 600).
import { C, S, fig, t, rect, ck } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-types-of-number';
export const needles = ['288', '600', '7200'];
const a = { 2: 5, 3: 2 }, b = { 2: 3, 3: 1, 5: 2 };
ck(2 ** 5 * 3 ** 2, 288); ck(2 ** 3 * 3 * 5 ** 2, 600);
const hcf = 2 ** 3 * 3, lcm = 2 ** 5 * 3 ** 2 * 5 ** 2; ck(hcf, 24); ck(lcm, 7200); ck(hcf * lcm, 288 * 600); ck(24 * 7200, 172800);
const pw = (p, e) => (e ? (e === 1 ? `${p}` : null) : '–');
const cols = [['', 230], ['2', 110], ['3', 110], ['5', 110], ['Value', 190]];
const rowsD = [
  ['288', ['2⁵', '3²', '–'], '', C.cream],
  ['600', ['2³', '3', '5²'], '', C.cream],
  ['HCF: lowest powers', ['2³', '3', '–'], '24', C.tealLight],
  ['LCM: highest powers', ['2⁵', '3²', '5²'], '7200', '#f3d9c8'],
];
const o = [];
const x0 = 75, y0 = 120, rh = 62;
let x = x0;
const xs = cols.map(([, w]) => { const s = x; x += w; return s; });
cols.forEach(([h, w], i) => { if (h) o.push(rect(xs[i], y0, w, 48, C.tealDark, C.tealDark, 8, 2) + t(xs[i] + w / 2, y0 + 33, `prime ${h}`, { size: 19, weight: 700, anchor: 'middle', fill: '#ffffff' })); });
o.push(rect(xs[0], y0, cols[0][1], 48, C.tealDark, C.tealDark, 8, 2) + t(xs[0] + cols[0][1] / 2, y0 + 33, 'Number', { size: 19, weight: 700, anchor: 'middle', fill: '#ffffff' }));
o.push(rect(xs[4], y0, cols[4][1], 48, C.tealDark, C.tealDark, 8, 2) + t(xs[4] + cols[4][1] / 2, y0 + 33, 'Value', { size: 19, weight: 700, anchor: 'middle', fill: '#ffffff' }));
rowsD.forEach(([n, cells, v, f], r) => {
  const y = y0 + 56 + r * rh;
  o.push(rect(xs[0], y, cols[0][1], rh - 8, f, C.panelEdge, 8, 2) + t(xs[0] + 14, y + 36, n, { size: r < 2 ? 22 : 18, weight: 700, fill: C.ink }));
  cells.forEach((c, i) => o.push(rect(xs[i + 1], y, cols[i + 1][1], rh - 8, f, C.panelEdge, 8, 2) + t(xs[i + 1] + cols[i + 1][1] / 2, y + 37, c, { size: 24, weight: 700, anchor: 'middle', fill: c === '–' ? C.muted : C.ink })));
  o.push(rect(xs[4], y, cols[4][1], rh - 8, f, C.panelEdge, 8, 2) + t(xs[4] + cols[4][1] / 2, y + 37, v, { size: 24, weight: 700, anchor: 'middle', fill: r === 3 ? C.rust : C.ink }));
});
o.push(t(450, 460, 'Check: 24 × 7200 = 172 800 = 288 × 600', { size: 20, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-hcf-lcm', '## HCF and LCM',
  S(500, 'HCF and LCM from prime factors', o.join('\n')),
  'A table of prime factors. 288 is 2 to the power 5 times 3 squared; 600 is 2 cubed times 3 times 5 squared. The HCF uses the lowest powers, 2 cubed times 3, which is 24. The LCM uses the highest powers, 2 to the 5 times 3 squared times 5 squared, which is 7200.',
  'HCF and LCM of 288 = 2⁵ × 3² and 600 = 2³ × 3 × 5²: HCF = 2³ × 3 = 24, LCM = 2⁵ × 3² × 5² = 7200.')];
