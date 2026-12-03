// OCR GCSE Maths J560 7.03 Transformations of curves: the four rules (curves drawn from exact formulae).
import { C, t, ln, pline, make } from '../ocr-gcse-maths-j560-helpers.mjs';
export const slug = 'ocr-gcse-mathematics-j560-transformations-of-curves-and-their-equations';
const o = [];
const SX = 38, SY = 15, A = 1.5; // pixels per unit; illustrative shift a = 1.5 units
const sample = (f, lo, hi, ox, oy) => { const pts = []; for (let x = lo; x <= hi + 1e-9; x += 0.05) pts.push([ox + x * SX, oy - f(x) * SY]); return pts; };
const panels = [
  { head: 'y = x² + a', sub: 'translation (0 over a)', rule: '(p, q) → (p, q + a)', base: (x) => x * x, f: (x) => x * x + A, lo: -2.2, hi: 2.2, col: C.tealDark },
  { head: 'y = (x + a)²', sub: 'translation (−a over 0)', rule: '(p, q) → (p − a, q)', base: (x) => x * x, f: (x) => (x + A) * (x + A), lo: -2.2 - A, hi: 2.2 - A, col: C.rust },
  { head: 'y = −x²', sub: 'reflection in the x-axis', rule: '(p, q) → (p, −q)', base: (x) => x * x, f: (x) => -x * x, lo: -2, hi: 2, col: C.blue },
  { head: 'y = (−x)³  (x replaced by −x)', sub: 'reflection in the y-axis', rule: '(p, q) → (−p, q)', base: (x) => x ** 3, f: (x) => (-x) ** 3, lo: -1.5, hi: 1.5, col: C.olive },
];
panels.forEach((p, i) => {
  const px = 25 + (i % 2) * 435, py = 125 + Math.floor(i / 2) * 270, ox = px + 205, oy = py + 150;
  o.push(`<rect x="${px}" y="${py}" width="415" height="255" rx="14" fill="#fff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
  o.push(t(px + 207, py + 30, p.head, { size: 20, weight: 700, anchor: 'middle', fill: p.col }));
  o.push(ln(px + 20, oy, px + 395, oy, C.ink, 2.5), ln(ox, py + 48, ox, py + 215, C.ink, 2.5));
  const baseLo = i === 3 ? -1.5 : i === 2 ? -2 : -2.2, baseHi = i === 3 ? 1.5 : i === 2 ? 2 : 2.2;
  o.push(pline(sample(p.base, baseLo, baseHi, ox, oy), C.muted, 3).replace('<polyline', '<polyline stroke-dasharray="8 7"'));
  o.push(pline(sample(p.f, p.lo, p.hi, ox, oy), p.col, 5));
  o.push(t(px + 207, py + 238, `${p.sub}:  ${p.rule}`, { size: 16, anchor: 'middle' }));
});
o.push(t(450, 672, 'Dashed curve: the original.', { size: 16, anchor: 'middle', fill: C.muted }), t(450, 692, 'Outside the expression it acts on y as expected; inside, on x the opposite way.', { size: 16, anchor: 'middle', fill: C.muted }));
export const figures = [{
  name: '01-four-rules', after: '## The four rules',
  svg: make('curves', 710, 'Transformations of curves', o),
  alt: 'Four panels, each with a dashed original curve and the transformed curve. Adding a to y translates the curve up by a. Replacing x with x plus a translates it left by a. Putting a minus sign in front of the whole expression reflects it in the x-axis. Replacing x with minus x reflects it in the y-axis. Each panel gives the matching rule for a point (p, q).',
  caption: 'Outside the expression the change acts on y as expected; inside, on x the opposite way. (x + a) moves the curve left.',
}];
