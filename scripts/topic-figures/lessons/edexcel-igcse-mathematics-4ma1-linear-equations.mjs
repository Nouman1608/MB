// Edexcel IGCSE Mathematics A (4MA1) 2.4 A: 7 - 3x = 2x + 22 solved step by step and checked (the notes' "both sides" example, x = -3).
import { assert, C, svg, t, arrow, panel, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-linear-equations';

const x = -3;
assert.equal(7 - 3 * x, 2 * x + 22); // both sides 16
assert.equal(7 - 3 * x, 16);
assert.equal(-15, 5 * x);
const o = [];
const rows = [
  { y: 190, eq: '7 − 3x = 2x + 22', tag: 'start' },
  { y: 285, eq: '7 = 5x + 22', tag: 'add 3x to both sides  (collect)' },
  { y: 380, eq: '−15 = 5x', tag: 'subtract 22 from both sides' },
  { y: 475, eq: 'x = −3', tag: 'divide both sides by 5' },
];
o.push(panel(40, 120, 820, 420));
rows.forEach((r, i) => {
  const fill = i === 3 ? '#dce9e7' : '#f4f6f6';
  o.push(`<rect x="90" y="${r.y - 34}" width="330" height="62" rx="12" fill="${fill}" stroke="${i === 3 ? C.tealDark : C.panelEdge}" stroke-width="2.5"/>`);
  o.push(t(255, r.y + 8, r.eq, { size: 28, weight: 700, anchor: 'middle', fill: i === 3 ? C.tealDark : C.ink }));
  if (i < 3) o.push(arrow(255, r.y + 32, 255, rows[i + 1].y - 38, { color: C.rust, marker: 'ahR', w: 3 }));
  if (i > 0) o.push(t(285, (rows[i - 1].y + r.y) / 2 + 6, r.tag, { size: 18, weight: 700, fill: C.rust }));
});
o.push(`<rect x="560" y="300" width="270" height="185" rx="14" fill="#ffffff" stroke="${C.tealDark}" stroke-width="2.5"/>`);
o.push(t(580, 336, 'Check in the ORIGINAL', { size: 18, weight: 700, fill: C.tealDark }));
o.push(t(580, 362, 'equation, x = −3:', { size: 18, weight: 700, fill: C.tealDark }));
o.push(t(580, 404, 'left:  7 − 3(−3) = 16', { size: 18 }));
o.push(t(580, 434, 'right: 2(−3) + 22 = 16', { size: 18 }));
o.push(t(580, 460, 'both sides agree', { size: 16, fill: C.tealDark, weight: 700 }));
export const figures = [fig('01-solve-and-check', '## One method for every linear equation',
  svg(W, 580, 'Solving a linear equation and checking it', o.join('\n')),
  'The equation 7 − 3x = 2x + 22 solved in steps: add 3x to give 7 = 5x + 22, subtract 22 to give −15 = 5x, divide by 5 to give x = −3, then a check in the original equation giving 16 on both sides.',
  'Collect, divide, then check in the original equation: 7 − 3x = 2x + 22 gives x = −3, and both sides equal 16.')];
