// AQA GCSE Physics 8463, Momentum (4.5.7). Conservation of momentum (symbols only); safety feature chain.
import { svg, panel, t, arrow } from '../style.mjs';
import { C, sb, box } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-momentum';

const trolley = (x, y, w, fill, label) =>
  `<rect x="${x}" y="${y}" width="${w}" height="46" rx="6" fill="${fill}" stroke="${C.ink}" stroke-width="3"/>` +
  `<circle cx="${x + 16}" cy="${y + 52}" r="9" fill="${C.ink}"/><circle cx="${x + w - 16}" cy="${y + 52}" r="9" fill="${C.ink}"/>` +
  t(x + w / 2, y + 30, label, { size: 19, weight: 700, anchor: 'middle' });

function conservation() {
  const o = [];
  o.push(t(450, 108, 'Choose a positive direction (here, right). Momentum p = m v; velocity to the left is negative.', { size: 15, anchor: 'middle', fill: C.muted }));
  // Row 1: stick together
  o.push(panel(40, 130, 820, 200));
  o.push(t(60, 160, 'Two objects stick together', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(70, 184, 'before', { size: 14, fill: C.muted }));
  o.push(trolley(70, 205, 90, C.cream, 'm' + sb('1')));
  o.push(arrow(115, 190, 195, 190, { color: C.blue, w: 3.5 }));
  o.push(t(155, 176, 'u' + sb('1'), { size: 17, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(trolley(260, 205, 90, C.tealLight, 'm' + sb('2')));
  o.push(arrow(305, 190, 345, 190, { color: C.blue, w: 3.5 }));
  o.push(t(318, 176, 'u' + sb('2'), { size: 17, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(490, 184, 'after', { size: 14, fill: C.muted }));
  o.push(trolley(490, 205, 90, C.cream, 'm' + sb('1')));
  o.push(trolley(580, 205, 90, C.tealLight, 'm' + sb('2')));
  o.push(arrow(535, 190, 650, 190, { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(t(600, 182, 'v', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(60, 312, 'm' + sb('1') + 'u' + sb('1') + ' + m' + sb('2') + 'u' + sb('2') + ' = (m' + sb('1') + ' + m' + sb('2') + ') v', { size: 20, weight: 700, fill: C.tealDark }));
  // Row 2: push apart
  o.push(panel(40, 350, 820, 200));
  o.push(t(60, 380, 'Two objects push apart from rest', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(70, 404, 'before: total momentum 0', { size: 14, fill: C.muted }));
  o.push(trolley(150, 425, 90, C.cream, 'm' + sb('1')));
  o.push(trolley(240, 425, 90, C.tealLight, 'm' + sb('2')));
  o.push(t(610, 404, 'after', { size: 14, fill: C.muted }));
  o.push(trolley(470, 425, 90, C.cream, 'm' + sb('1')));
  o.push(arrow(548, 412, 474, 412, { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(t(511, 402, 'v' + sb('1'), { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(trolley(660, 425, 90, C.tealLight, 'm' + sb('2')));
  o.push(arrow(668, 412, 742, 412, { color: C.blue, w: 3.5 }));
  o.push(t(705, 402, 'v' + sb('2'), { size: 17, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(60, 532, '0 = m' + sb('1') + 'v' + sb('1') + ' + m' + sb('2') + 'v' + sb('2') + ',  so  m' + sb('1') + 'v' + sb('1') + ' = −m' + sb('2') + 'v' + sb('2'), { size: 20, weight: 700, fill: C.tealDark }));
  return svg(900, 575, 'Conservation of momentum', o.join('\n'));
}

function safety() {
  const o = [];
  const items = [
    [['The safety feature', 1], ['deforms: air bag', 0], ['squashes, seat belt', 0], ['stretches, foam', 0], ['compresses', 0]],
    [['The time taken for', 0], ['the person’s', 0], ['momentum to change', 0], ['increases', 1]],
    [['The rate of change', 0], ['of momentum', 0], ['decreases', 1]],
    [['The force on the', 0], ['person', 0], ['decreases', 1], ['less injury', 0]],
  ];
  const bw = 190, gap = 30, x0 = 30, y = 130, bh = 170;
  items.forEach((it, i) => {
    const x = x0 + i * (bw + gap);
    o.push(box(x, y, bw, bh, i === 3 ? '#efe0a8' : C.tealLight, C.ink, 2.5));
    it.forEach(([s, b], k) => o.push(t(x + bw / 2, y + 40 + k * 26, s, { size: 16, weight: b ? 700 : 400, anchor: 'middle', fill: b ? C.tealDark : C.ink })));
    if (i < 3) o.push(arrow(x + bw + 4, y + bh / 2, x + bw + gap - 4, y + bh / 2, { w: 3.5 }));
  });
  o.push(panel(40, 335, 820, 140));
  o.push(t(60, 371, 'Force = rate of change of momentum:   F = m Δv / Δt', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(60, 405, 'Same change in momentum, longer time: smaller force.   Shorter time: larger force.', { size: 16 }));
  o.push(t(60, 437, 'Examples: air bag, seat belt, gym crash mat, cycle helmet foam liner, playground surface.', { size: 16, fill: C.muted }));
  return svg(900, 500, 'Why safety features reduce the force', o.join('\n'));
}

export const figures = [
  { name: '01-conservation', after: '## 4.5.7.2 Conservation of momentum', svg: conservation(),
    alt: 'Two trolley diagrams for conservation of momentum with right taken as positive. When two objects stick together, m1 u1 plus m2 u2 equals m1 plus m2 times v. When two objects push apart from rest, the total momentum is zero before and after, so m1 v1 equals minus m2 v2 and the objects move off in opposite directions.',
    caption: 'Conservation of momentum: stick together, and push apart from rest (total momentum stays zero).' },
  { name: '02-safety-features', after: '## 4.5.7.3 Changes in momentum (physics only)', svg: safety(),
    alt: 'A chain of four boxes. A safety feature deforms, so the time taken for the person’s momentum to change increases, so the rate of change of momentum decreases, so the force on the person decreases and there is less injury. Force equals the rate of change of momentum, F equals m delta v over delta t.',
    caption: 'Safety features: longer time to change momentum means a smaller force (F = m Δv / Δt).' },
];
