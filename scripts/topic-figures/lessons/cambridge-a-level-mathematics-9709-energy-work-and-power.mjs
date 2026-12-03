// Figure for Cambridge A Level Mathematics 9709, 4.5 Energy, work and power: W = F d cos(theta) and which forces do work (the notes' formula sheet and table).
import { svg, panel, t, C, arrow, path } from '../style.mjs';
import { dash, rect, dot } from '../shapes.mjs';
import { W, near } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-energy-work-and-power';

function work() {
  const th = (35 * Math.PI) / 180;                  // drawn angle; only the symbol theta is labelled
  const Lf = 230;
  const cx = 225, cy = 430;                          // force acts at the centre of the block
  const ex = cx + Lf * Math.cos(th), ey = cy - Lf * Math.sin(th);
  near(Math.hypot(Lf * Math.cos(th), Lf * Math.sin(th)), Lf, 1e-9);   // components recombine to F
  const o = [];
  o.push(line0(60, 470, 560, 470));
  o.push(rect(150, 390, 150, 80, C.sand, C.ink, 3, 6));
  o.push(t(162, 458, 'block', { size: 15, weight: 700 }));
  o.push(dash(cx, cy, ex, cy, C.tealDark, 3));
  o.push(dash(ex, cy, ex, ey, C.muted, 3));
  o.push(arrow(cx, cy, ex, ey, { color: C.rust, w: 5, marker: 'ahR' }));
  // angle arc
  const ar = 70;
  o.push(path(`M${cx + ar},${cy} A${ar},${ar} 0 0 0 ${cx + ar * Math.cos(th)},${cy - ar * Math.sin(th)}`, { stroke: C.ink, w: 2.5 }));
  o.push(t(cx + ar + 8, cy - 14, 'θ', { size: 22, weight: 700 }));
  o.push(t(ex + 10, ey - 4, 'F', { size: 22, weight: 700, fill: C.rust }));
  o.push(t(ex + 14, (cy + ey) / 2 + 6, 'F sin θ', { size: 17, weight: 700, fill: C.muted }));
  o.push(t(ex + 14, (cy + ey) / 2 + 28, '(no work)', { size: 14, fill: C.muted }));
  o.push(t(ex + (cx - ex) / 2 + 30, cy + 26, 'F cos θ', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  // displacement
  o.push(arrow(150, 505, 520, 505, { color: C.blue, w: 4, marker: 'ah' }));
  o.push(t(335, 534, 'displacement d', { size: 18, weight: 700, fill: C.blue, anchor: 'middle' }));
  // key panel
  o.push(panel(580, 140, 280, 250));
  o.push(t(600, 178, 'W = F d cos θ', { size: 26, weight: 700, fill: C.rust }));
  o.push(t(600, 212, 'θ is the angle between the', { size: 16 }));
  o.push(t(600, 234, 'force and the displacement.', { size: 16 }));
  o.push(t(600, 272, 'Only the component along', { size: 16, fill: C.tealDark, weight: 700 }));
  o.push(t(600, 294, 'the motion, F cos θ, does work.', { size: 16, fill: C.tealDark, weight: 700 }));
  o.push(t(600, 332, 'Units: joules (J) for work,', { size: 15, fill: C.muted }));
  o.push(t(600, 354, 'watts (W) for power.', { size: 15, fill: C.muted }));
  // table
  const rows = [
    ['Driving force or tension along the motion', 'F d (positive)'],
    ['Force at θ to the motion', 'F d cos θ'],
    ['Friction or resistance', 'F d done against it'],
    ['Normal reaction', 'none (perpendicular to motion)'],
    ['Weight, horizontal motion', 'none'],
    ['Weight, motion through vertical height h', 'mgh, appearing as a change in PE'],
  ];
  const ty = 568, rh = 38;
  o.push(rect(60, ty, 780, rh, C.tealLight, C.panelEdge, 2, 8));
  o.push(t(80, ty + 26, 'Force', { size: 17, weight: 700 }), t(500, ty + 26, 'Work done during the motion', { size: 17, weight: 700 }));
  rows.forEach(([a, b], i) => {
    const y = ty + rh * (i + 1);
    o.push(rect(60, y, 780, rh, '#ffffff', C.panelEdge, 2, 0));
    o.push(t(80, y + 25, a, { size: 16 }));
    o.push(t(500, y + 25, b, { size: 16, weight: 700, fill: /none/.test(b) ? C.muted : C.rust }));
  });
  return svg(W, ty + rh * 7 + 36, 'Which forces do work?', o.join('\n'));
}
const line0 = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.rockDark}" stroke-width="5" stroke-linecap="round"/>`;

export const figures = [
  { name: '01-work-done-by-a-force', after: '## Work done by a constant force', svg: work(),
    alt: 'A block on horizontal ground with a force F acting at angle theta above the direction of the displacement d. F is split into F cos theta along the motion and F sin theta perpendicular to it. Work done is F d cos theta. A table lists which forces do work: driving force F d, force at an angle F d cos theta, friction F d done against it, normal reaction none, weight on horizontal motion none, weight through height h m g h as a change in potential energy.',
    caption: 'Work done by a constant force is W = Fd cos θ: only the component along the motion counts.' },
];
