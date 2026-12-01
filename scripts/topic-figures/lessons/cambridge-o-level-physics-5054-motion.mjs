// Figures for Cambridge O Level Physics 5054, Motion (1.2). Graph shapes only; gradient and area rules as in the notes.
import { C, svg, panel, t, arrow, path, badge } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-o-level-physics-5054-motion';
const W = 900;

function graphs() {
  const o = [];
  const oy = 400;
  const ax = (ox, xl, yl) => `<line x1="${ox}" y1="${oy}" x2="${ox + 340}" y2="${oy}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>` +
    `<line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - 250}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>` +
    t(ox + 334, oy + 34, xl, { size: 18, weight: 700, anchor: 'end' }) + t(ox + 14, oy - 240, yl, { size: 18, weight: 700 });
  // (a) distance-time
  const a = 70;
  o.push(t(a + 170, 116, 'Distance–time', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(a + 170, 140, 'gradient = speed', { size: 17, anchor: 'middle', fill: C.tealDark, weight: 700 }));
  o.push(ax(a, 'time', 'distance'));
  o.push(line(a, oy, a + 100, oy - 90, C.blue, 5));
  o.push(line(a + 100, oy - 90, a + 180, oy - 90, C.blue, 5));
  o.push(path(`M${a + 180} ${oy - 90} Q${a + 250} ${oy - 90} ${a + 310} ${oy - 230}`, { stroke: C.blue, w: 5 }));
  o.push(badge(a + 40, oy - 62, 14, '1'), badge(a + 140, oy - 112, 14, '2'), badge(a + 262, oy - 130, 14, '3'));
  // (b) speed-time
  const b = 490;
  o.push(t(b + 170, 116, 'Speed–time', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(b + 170, 140, 'gradient = acceleration; area = distance', { size: 17, anchor: 'middle', fill: C.tealDark, weight: 700 }));
  o.push(ax(b, 'time', 'speed'));
  o.push(`<polygon points="${b},${oy} ${b + 90},${oy - 160} ${b + 220},${oy - 160} ${b + 300},${oy}" fill="${C.tealLight}" stroke="none"/>`);
  o.push(`<polyline points="${b},${oy} ${b + 90},${oy - 160} ${b + 220},${oy - 160} ${b + 300},${oy}" fill="none" stroke="${C.blue}" stroke-width="5" stroke-linejoin="round"/>`);
  o.push(badge(b + 32, oy - 100, 14, '1'), badge(b + 155, oy - 184, 14, '2'), badge(b + 272, oy - 100, 14, '3'));
  o.push(t(b + 155, oy - 50, 'area', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  // keys
  o.push(t(a, 472, '1  constant speed (straight slope)', { size: 16 }));
  o.push(t(a, 494, '2  at rest (horizontal)', { size: 16 }));
  o.push(t(a, 516, '3  accelerating (steepening curve)', { size: 16 }));
  o.push(t(b, 472, '1  constant acceleration (straight slope up)', { size: 16 }));
  o.push(t(b, 494, '2  constant speed (horizontal)', { size: 16 }));
  o.push(t(b, 516, '3  constant deceleration (straight slope down)', { size: 16 }));
  return svg(W, 560, 'Reading graph shapes', o.join('\n'));
}

export const figures = [
  { name: '01-graph-shapes', after: '## Reading graph shapes', svg: graphs(),
    alt: 'Two graphs. On the distance-time graph a straight slope is constant speed, a horizontal line is at rest and a steepening curve is accelerating; the gradient is the speed. On the speed-time graph a straight slope up is constant acceleration, a horizontal line is constant speed and a straight slope down is constant deceleration; the gradient is the acceleration and the shaded area under the line is the distance.',
    caption: 'Distance–time: gradient is speed. Speed–time: gradient is acceleration, area is distance.' },
];
