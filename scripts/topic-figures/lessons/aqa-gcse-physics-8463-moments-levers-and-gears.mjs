// AQA GCSE Physics 8463, Moments, levers and gears (4.5.4). Principle of moments on a balanced beam; meshing gears.
import { svg, panel, t, arrow } from '../style.mjs';
import { C, sb } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-moments-levers-and-gears';

function moments() {
  const o = [];
  const px = 450, by = 250;
  o.push(`<rect x="130" y="${by}" width="640" height="22" fill="${C.rock}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<polygon points="${px},${by + 22} ${px - 34},${by + 90} ${px + 34},${by + 90}" fill="${C.mustard}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(t(px, by + 80, 'pivot', { size: 14, weight: 700, anchor: 'middle' }));
  // left force (anticlockwise) at x=250, right force (clockwise) at x=640
  o.push(arrow(250, by - 100, 250, by - 4, { color: C.blue, w: 4.5 }));
  o.push(t(250, by - 112, 'F' + sb('1'), { size: 22, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(arrow(640, by - 100, 640, by - 4, { color: C.rust, marker: 'ahR', w: 4.5 }));
  o.push(t(640, by - 112, 'F' + sb('2'), { size: 22, weight: 700, anchor: 'middle', fill: C.rust }));
  // distances, drawn below the pivot so the arrowheads stay clear of it
  for (const x of [250, px, 640]) o.push(`<line x1="${x}" y1="${x === px ? by + 90 : by + 22}" x2="${x}" y2="${by + 120}" stroke="${C.muted}" stroke-width="1.5" stroke-dasharray="5 5"/>`);
  o.push(`<line x1="250" y1="${by + 112}" x2="${px}" y2="${by + 112}" stroke="${C.blue}" stroke-width="2.5" marker-start="url(#ah)" marker-end="url(#ah)"/>`);
  o.push(t(350, by + 138, 'd' + sb('1'), { size: 20, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(`<line x1="${px}" y1="${by + 112}" x2="640" y2="${by + 112}" stroke="${C.rust}" stroke-width="2.5" marker-start="url(#ah)" marker-end="url(#ah)"/>`);
  o.push(t(545, by + 138, 'd' + sb('2'), { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(264, by - 52, 'turns anticlockwise', { size: 15, anchor: 'start', fill: C.blue }));
  o.push(t(654, by - 52, 'turns clockwise', { size: 15, anchor: 'start', fill: C.rust }));
  o.push(panel(40, 400, 820, 150));
  o.push(t(60, 434, 'Moment M = F d  (N m): force × perpendicular distance from the pivot to the line of action', { size: 17, weight: 700 }));
  o.push(t(60, 468, 'Balanced: total clockwise moment = total anticlockwise moment', { size: 17 }));
  o.push(t(60, 500, 'F' + sb('1') + ' d' + sb('1') + ' = F' + sb('2') + ' d' + sb('2'), { size: 22, weight: 700, fill: C.tealDark }));
  o.push(t(300, 500, 'A force whose line of action passes through the pivot has zero moment.', { size: 15, fill: C.muted }));
  o.push(t(60, 530, 'Measure from the pivot, not from the end of the object.', { size: 15, fill: C.muted }));
  return svg(900, 575, 'The principle of moments', o.join('\n'));
}

function gear(cx, cy, r, col) {
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}" stroke="${C.ink}" stroke-width="3"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${r + 7}" fill="none" stroke="${C.ink}" stroke-width="14" stroke-dasharray="${(2 * Math.PI * (r + 7)) / (Math.round(r / 4) * 2)} ${(2 * Math.PI * (r + 7)) / (Math.round(r / 4) * 2)}"/>`;
  return s;
}

function gears() {
  const o = [];
  const r1 = 50, r2 = 100, y = 320, x1 = 250, x2 = x1 + r1 + r2 + 14;
  o.push(gear(x1, y, r1, C.cream));
  o.push(gear(x2, y, r2, C.tealLight));
  o.push(t(x1, y + 8, 'driver', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(x2, y + 8, 'driven', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(x1, y + r1 + 40, 'smaller', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(x2, y + r2 + 40, 'larger (more teeth)', { size: 15, anchor: 'middle', fill: C.muted }));
  // rotation arrows (opposite senses)
  o.push(`<path d="M${x1 - 40} ${y - 100} A 70 70 0 0 1 ${x1 + 40} ${y - 100}" fill="none" stroke="${C.blue}" stroke-width="4" marker-end="url(#ah)"/>`);
  o.push(`<path d="M${x2 + 50} ${y - 150} A 80 80 0 0 0 ${x2 - 50} ${y - 150}" fill="none" stroke="${C.rust}" stroke-width="4" marker-end="url(#ahR)"/>`);
  o.push(t(x1, y - 120, 'clockwise', { size: 15, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(x2, y - 172, 'anticlockwise', { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(panel(40, 480, 820, 150));
  o.push(t(60, 514, 'Meshing gears turn in opposite directions. The forces at the teeth are equal and opposite.', { size: 16 }));
  o.push(t(60, 544, 'Moment on each gear = force at the teeth × that gear’s radius.', { size: 16 }));
  o.push(t(60, 574, 'Larger driven gear: larger moment, turns slower.   Smaller driven gear: smaller moment, turns faster.', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(60, 604, 'Ratio of moments = ratio of radii = ratio of numbers of teeth (ignoring friction).', { size: 16, fill: C.muted }));
  return svg(900, 660, 'Gears', o.join('\n'));
}

export const figures = [
  { name: '01-principle-of-moments', after: '## The principle of moments', svg: moments(),
    alt: 'A beam balanced on a pivot. Force F1 acts downwards at distance d1 on the left and turns the beam anticlockwise; force F2 acts downwards at distance d2 on the right and turns it clockwise. Moment is force times perpendicular distance from the pivot, M equals F d, and when balanced F1 d1 equals F2 d2, so total clockwise moment equals total anticlockwise moment.',
    caption: 'Principle of moments: when balanced, clockwise moments equal anticlockwise moments (F₁d₁ = F₂d₂).' },
  { name: '02-gears', after: '## Gears', svg: gears(),
    alt: 'A small driver gear meshing with a larger driven gear, turning in opposite directions. A larger driven gear receives a larger moment but turns more slowly; a smaller driven gear receives a smaller moment but turns faster. The ratio of moments equals the ratio of radii and of numbers of teeth.',
    caption: 'Gears: a larger driven gear gets a larger moment but turns more slowly, in the opposite direction.' },
];
