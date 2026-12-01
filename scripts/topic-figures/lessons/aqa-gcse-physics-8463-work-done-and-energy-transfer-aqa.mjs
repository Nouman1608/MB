// AQA GCSE Physics 8463, Work done and energy transfer (4.5.2). W = F s and the three checks for work being done.
import { svg, panel, t, arrow } from '../style.mjs';
import { C } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-work-done-and-energy-transfer-aqa';

const block = (x, y) => `<rect x="${x}" y="${y}" width="90" height="56" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/>`;

function checks() {
  const o = [];
  const W = 270, y = 110;
  const px = [30, 315, 600];
  px.forEach((x) => o.push(panel(x, y, W, 270)));
  // 1: work done
  o.push(t(px[0] + W / 2, y + 32, 'Force and movement', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(px[0] + W / 2, y + 52, 'along the line of action', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(block(px[0] + 50, y + 130));
  o.push(arrow(px[0] + 140, y + 158, px[0] + 215, y + 158, { color: C.blue, w: 5 }));
  o.push(t(px[0] + 180, y + 146, 'F', { size: 20, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(`<line x1="${px[0] + 50}" y1="${y + 215}" x2="${px[0] + 215}" y2="${y + 215}" stroke="${C.ink}" stroke-width="2.5" marker-end="url(#ah)"/>`);
  o.push(t(px[0] + 132, y + 238, 's (movement)', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(px[0] + W / 2, y + 264, 'YES: W = F s', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  // 2: no movement
  o.push(t(px[1] + W / 2, y + 32, 'Force, but no movement', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(px[1] + W / 2, y + 52, 'e.g. holding a bag still', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(block(px[1] + 90, y + 130));
  o.push(arrow(px[1] + 135, y + 128, px[1] + 135, y + 78, { color: C.blue, w: 5 }));
  o.push(t(px[1] + 152, y + 108, 'F', { size: 20, weight: 700, fill: C.blue }));
  o.push(t(px[1] + W / 2, y + 224, 'no displacement', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(px[1] + W / 2, y + 264, 'NO work done', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  // 3: movement at right angles
  o.push(t(px[2] + W / 2, y + 32, 'Movement at right angles', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(px[2] + W / 2, y + 52, 'e.g. carrying a bag level', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(block(px[2] + 50, y + 130));
  o.push(arrow(px[2] + 95, y + 128, px[2] + 95, y + 78, { color: C.blue, w: 5 }));
  o.push(t(px[2] + 112, y + 108, 'F', { size: 20, weight: 700, fill: C.blue }));
  o.push(`<line x1="${px[2] + 50}" y1="${y + 215}" x2="${px[2] + 215}" y2="${y + 215}" stroke="${C.ink}" stroke-width="2.5" marker-end="url(#ah)"/>`);
  o.push(t(px[2] + 132, y + 238, 'movement', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(px[2] + W / 2, y + 264, 'NO work by F', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(panel(30, 400, 840, 140));
  o.push(t(50, 435, 'Work done = energy transferred. W = F s: joules (J) = newtons (N) × metres (m); 1 N m = 1 J.', { size: 16, weight: 700 }));
  o.push(t(50, 466, 'Three checks: is there a force? does the object move? does it move along the force’s line of action?', { size: 15 }));
  o.push(t(50, 492, 'All three yes: work is done by that force. Any no: it is not.', { size: 15 }));
  o.push(t(50, 520, 'Convert units first: kN, kJ, MJ, cm, mm, km to N, J, m.', { size: 15, fill: C.muted }));
  return svg(900, 565, 'Is work being done?', o.join('\n'));
}

export const figures = [
  { name: '01-three-checks', after: '## What "work done" means', svg: checks(),
    alt: 'Three cases. A force with movement along its line of action does work, W equals F s. A force with no movement, such as holding a bag still, does no work because there is no displacement. A force with movement at right angles to it, such as carrying a bag across a level floor, does no work by that force. Work done is energy transferred, in joules, and 1 N m equals 1 J.',
    caption: 'Work is done only when the object moves along the force’s line of action: W = F s.' },
];
