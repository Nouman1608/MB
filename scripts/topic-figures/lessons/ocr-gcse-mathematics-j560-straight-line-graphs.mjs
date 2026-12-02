// OCR GCSE Maths J560 7.02 Straight-line graphs: the four kinds of gradient and the core formulae.
import { C, t, ln, dsh, circ, make, box } from '../ocr-gcse-maths-j560-helpers.mjs';
export const slug = 'ocr-gcse-mathematics-j560-straight-line-graphs';
const o = [];
const panels = [
  ['Positive', 'rises left to right'],
  ['Negative', 'falls left to right'],
  ['Zero: y = k', 'horizontal'],
  ['Undefined: x = k', 'vertical'],
];
panels.forEach(([head, sub], i) => {
  const px = 25 + i * 218, py = 125, ox = px + 32, oy = py + 190;
  o.push(`<rect x="${px}" y="${py}" width="205" height="270" rx="14" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
  o.push(t(px + 102, py + 32, head, { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(ln(ox, oy, ox + 150, oy, C.ink, 2.5), ln(ox, oy, ox, oy - 135, C.ink, 2.5));
  const col = [C.tealDark, C.rust, C.blue, C.olive][i];
  if (i === 0) {
    const k = 0.7, P1 = [ox + 25, oy - 25], P2 = [ox + 115, oy - 25 - 90 * k];
    o.push(ln(ox + 6, oy - 6 * k - 19, ox + 140, oy - 19 - 140 * k + 6 * k, col, 4.5));
    o.push(dsh(P1[0], P1[1], P2[0], P1[1], C.muted, 2.5), dsh(P2[0], P1[1], P2[0], P2[1], C.muted, 2.5), circ(P1[0], P1[1], 5, C.mustard, C.ink, 2), circ(P2[0], P2[1], 5, C.mustard, C.ink, 2));
    o.push(t((P1[0] + P2[0]) / 2, P1[1] + 20, 'run', { size: 16, anchor: 'middle', fill: C.muted }), t(P2[0] + 8, (P1[1] + P2[1]) / 2 + 5, 'rise', { size: 16, anchor: 'start', fill: C.muted }));
  }
  if (i === 1) o.push(ln(ox + 10, oy - 115, ox + 140, oy - 25, col, 4.5));
  if (i === 2) o.push(ln(ox + 8, oy - 75, ox + 142, oy - 75, col, 4.5));
  if (i === 3) o.push(ln(ox + 80, oy - 6, ox + 80, oy - 128, col, 4.5));
  o.push(t(px + 102, py + 232, sub, { size: 17, anchor: 'middle' }));
  o.push(t(px + 102, py + 255, i === 0 ? 'm = rise ÷ run' : i === 3 ? 'not of the form y = mx + c' : '', { size: 15, anchor: 'middle', fill: C.muted }));
});
o.push(box(25, 420, 420, 66, [['m = (y₂ − y₁)/(x₂ − x₁)', { weight: 700 }]], { size: 23, fill: '#eef3f2' }));
o.push(box(460, 420, 165, 66, [['y = mx + c', { weight: 700 }]], { size: 23, fill: '#eef3f2' }));
o.push(box(640, 420, 235, 66, [['perpendicular (Higher tier):', {}], ['m₁ × m₂ = −1', { weight: 700 }]], { size: 18, fill: '#eef3f2' }));
export const figures = [{
  name: '01-gradient-kinds', after: '## Gradient from a graph',
  svg: make('slg', 520, 'Gradient of a straight line', o, 'Sign of the gradient from the direction of the line'),
  alt: 'Four graphs. A line that rises left to right has a positive gradient, found as rise divided by run. A line that falls left to right has a negative gradient. A horizontal line y = k has gradient 0. A vertical line x = k has an undefined gradient and is not of the form y = mx + c. Formulae: m equals y2 minus y1 over x2 minus x1; y equals mx plus c; for perpendicular lines the gradients multiply to minus 1.',
  caption: 'Gradient m = (y₂ − y₁)/(x₂ − x₁). Rising lines have positive gradient, falling lines negative, horizontal lines 0, vertical lines undefined.',
}];
