// Figure for Cambridge A Level Mathematics 9709, 4.3 Momentum: conservation of momentum for a direct impact (the notes' "Core results" and four-step routine).
import { svg, panel, t, C, arrow } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { W } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-momentum';

const SUB = { 1: '₁', 2: '₂' };
const sub = (base, s) => `${base}${SUB[s]}`;
const m1 = (extra = '') => `${sub('m', '1')}${extra}`;

function collision() {
  const o = [];
  const box = (x, y, w, label, fill) => rect(x, y, w, 62, fill, C.ink, 3, 8) + t(x + w / 2, y + 40, label, { size: 20, weight: 700, anchor: 'middle' });
  const vel = (x, y, label, col = C.rust) => arrow(x, y, x + 70, y, { color: col, w: 4, marker: col === C.rust ? 'ahR' : 'ah' }) + t(x + 35, y - 10, label, { size: 18, weight: 700, anchor: 'middle', fill: col });
  // positive direction key
  o.push(arrow(60, 128, 140, 128, { color: C.ink, w: 4 }));
  o.push(t(150, 134, 'choose a positive direction', { size: 16, weight: 700 }));
  const rows = [
    { y: 168, nx: 200, tag: 'Before', note: 'A behind B, both moving in the positive direction' },
    { y: 318, nx: 600, tag: 'After: they coalesce', note: 'one body of mass m₁ + m₂' },
    { y: 468, nx: 400, tag: 'After: they bounce apart', note: 'A cannot end up faster than B in the positive direction' },
  ];
  rows.forEach((r, i) => {
    o.push(panel(40, r.y - 22, 820, 130, '#ffffff'));
    o.push(t(60, r.y + 4, r.tag, { size: 19, weight: 700, fill: i ? C.tealDark : C.blue }));
    o.push(t(r.nx, r.y + 4, r.note, { size: 15, fill: C.muted }));
  });
  // before
  o.push(box(250, 210, 90, sub('m', '1'), C.sand), box(390, 210, 110, sub('m', '2'), C.teal));
  o.push(vel(270, 196, sub('u', '1')), vel(420, 196, sub('u', '2')));
  // coalesce
  o.push(box(290, 360, 210, `(${sub('m', '1')} + ${sub('m', '2')})`, `${C.cream}`));
  o.push(vel(350, 346, 'V'));
  // bounce
  o.push(box(250, 510, 90, sub('m', '1'), C.sand), box(390, 510, 110, sub('m', '2'), C.teal));
  o.push(vel(270, 496, sub('v', '1')), vel(420, 496, sub('v', '2')));
  // equations
  o.push(t(560, 232, `${m1()}${sub('u', '1')} + ${sub('m', '2')}${sub('u', '2')}`, { size: 18, weight: 700 }));
  o.push(t(560, 258, 'is the total momentum', { size: 14, fill: C.muted }));
  o.push(t(540, 388, `${sub('m', '1')}${sub('u', '1')} + ${sub('m', '2')}${sub('u', '2')} = (${sub('m', '1')} + ${sub('m', '2')})V`, { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(540, 538, `${sub('m', '1')}${sub('u', '1')} + ${sub('m', '2')}${sub('u', '2')} = ${sub('m', '1')}${sub('v', '1')} + ${sub('m', '2')}${sub('v', '2')}`, { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(450, 640, 'Write every velocity with its sign, enter unknowns as +v, then interpret the sign of each answer.', { size: 16, weight: 700, anchor: 'middle', fill: C.ink }));
  return svg(W, 676, 'Conservation of momentum in a direct impact', o.join('\n'));
}

export const figures = [
  { name: '01-direct-impact', after: '## Conservation in a direct impact', svg: collision(),
    alt: 'Three rows showing two bodies A and B on a line with a chosen positive direction. Before: A of mass m1 and velocity u1 behind B of mass m2 and velocity u2. After coalescing: one body of mass m1 plus m2 with velocity V, so m1 u1 plus m2 u2 equals m1 plus m2 times V. After bouncing apart: velocities v1 and v2, so m1 u1 plus m2 u2 equals m1 v1 plus m2 v2. A cannot end up faster than B in the positive direction.',
    caption: 'Momentum before equals momentum after, with every velocity signed against a chosen positive direction.' },
];
