// Cambridge IGCSE Mathematics 0580 surds: the notes' table of largest square factors (98, 180, 128, 20).
import { C, S, fig, t, box, conn, ck, steps } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-surds';
export const needles = ['√98', '√180', '√128', '√20'];
const rows = [[98, 49, 2, 7], [180, 36, 5, 6], [128, 64, 2, 8], [20, 4, 5, 2]];
for (const [n, sq, rest, k] of rows) { ck(sq * rest, n); ck(k * k, sq); }
const o = [];
const heads = [['Surd', 130], ['Split off the largest square', 440], ['Simplest form', 760]];
heads.forEach(([h, x]) => o.push(t(x, 130, h, { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark })));
rows.forEach(([n, sq, rest, k], i) => {
  const y = 190 + i * 80;
  o.push(box(130, y, 150, 56, [`√${n}`], { size: 24, fill: C.cream, edge: C.olive }));
  o.push(box(440, y, 300, 56, [`√${sq} × √${rest}`], { size: 24, fill: '#ffffff', edge: C.tealDark }));
  o.push(box(760, y, 150, 56, [`${k}√${rest}`], { size: 24, fill: C.tealLight, edge: C.rust, color: C.rust }));
  o.push(conn([210, y], [280, y], { col: C.ink, w: 3 }));
  o.push(conn([592, y], [676, y], { col: C.ink, w: 3 }));
});
o.push(t(450, 505, 'Take out the largest square factor: 49, 36, 64 and 4.', { size: 19, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-largest-square-factor', '## Simplifying (1.18.1)',
  S(530, 'Simplifying with the largest square factor', o.join('\n')),
  'Four rows showing a surd, its split into a square number times another number, and its simplest form: root 98 = root 49 times root 2 = 7 root 2; root 180 = root 36 times root 5 = 6 root 5; root 128 = root 64 times root 2 = 8 root 2; root 20 = root 4 times root 5 = 2 root 5.',
  'Largest square factor: √98 = 7√2, √180 = 6√5, √128 = 8√2, √20 = 2√5.')];
