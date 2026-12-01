// Figures for OxfordAQA A-level Mathematics 9660, M1.4 Momentum and impulse.
// Numbers are the lesson's own: signed momentum (car +18 000 N s, ball -4.8 N s),
// worked example 2 (A 4 kg, B 2 kg; impulses -16 and +16 N s), worked example 4 (0.2 kg ball, 2.5 m, 1.6 m, 7 and 5.6 m/s, 2.52 N s).
import { C, svg, t, arrow } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-mathematics-9660-m1-momentum-and-impulse';
const W = 900;

// ---------- 1. Signs: momentum is a vector ----------
function signs() {
  const o = [];
  o.push(arrow(300, 120, 600, 120, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(t(450, 104, 'right is positive', { size: 19, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  // car row
  o.push(rect(130, 190, 130, 60, C.tealLight, C.tealDark, 3, 8));
  o.push(t(195, 227, '1200 kg', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(arrow(260, 220, 400, 220, { color: C.tealDark, marker: 'ahT', w: 5 }));
  o.push(t(330, 200, '15 m s⁻¹', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(440, 227, 'momentum = 1200 × 15 = +18 000 N s', { size: 20, weight: 700 }));
  // ball row
  o.push(rect(330, 310, 100, 60, C.cream, C.olive, 3, 8));
  o.push(t(380, 347, '0.16 kg', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(arrow(330, 340, 190, 340, { color: C.rust, marker: 'ahR', w: 5 }));
  o.push(t(260, 320, '30 m s⁻¹', { size: 18, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(450, 347, 'momentum = 0.16 × (−30) = −4.8 N s', { size: 20, weight: 700, fill: C.rust }));
  o.push(t(450, 420, 'Two bodies with momenta +6 N s and −6 N s: total momentum 0', { size: 18, anchor: 'middle', fill: C.muted }));
  const n = note(60, 460, 780, [
    'Momentum = mass × velocity, unit kg m s⁻¹ (the same as N s), and it has a direction.',
    'In a straight line, direction is a sign: choose the positive direction before any working.',
    ['Total momentum is the signed sum, so two moving bodies can have total momentum zero.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 460 + n.height + 40, 'Momentum is signed: choose a direction', o.join('\n'));
}

// ---------- 2. Collision before and after ----------
function collision() {
  const o = [];
  o.push(arrow(300, 112, 600, 112, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(t(450, 98, 'right is positive', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  const row = (y, label, aDir, aTxt, bDir, bTxt, eq) => {
    o.push(t(30, y + 38, label, { size: 20, weight: 700, fill: C.muted }));
    o.push(rect(150, y, 80, 60, C.tealLight, C.tealDark, 3, 8));
    o.push(t(190, y + 36, '4 kg', { size: 18, weight: 700, anchor: 'middle' }));
    o.push(rect(640, y, 80, 60, C.cream, C.olive, 3, 8));
    o.push(t(680, y + 36, '2 kg', { size: 18, weight: 700, anchor: 'middle' }));
    const [ax1, ax2] = aDir > 0 ? [230, 230 + aTxt[0]] : [150, 150 - aTxt[0]];
    const [bx1, bx2] = bDir > 0 ? [720, 720 + bTxt[0]] : [640, 640 - bTxt[0]];
    o.push(arrow(ax1, y + 30, ax2, y + 30, { color: C.tealDark, marker: 'ahT', w: 5 }));
    o.push(arrow(bx1, y + 30, bx2, y + 30, { color: C.olive, marker: 'ahO', w: 5 }));
    o.push(t((ax1 + ax2) / 2, y - 10, aTxt[1], { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' }));
    o.push(t((bx1 + bx2) / 2, y - 10, bTxt[1], { size: 18, weight: 700, fill: C.olive, anchor: 'middle' }));
    o.push(t(450, y + 36, eq, { size: 19, weight: 700, anchor: 'middle' }));
  };
  row(170, 'Before', 1, [108, '3 m s⁻¹'], -1, [180, '5 m s⁻¹'], '');
  o.push(t(450, 240, 'total = 4(3) + 2(−5) = 2', { size: 19, weight: 700, anchor: 'middle' }));
  row(320, 'After', -1, [36, '1 m s⁻¹'], 1, [108, '3 m s⁻¹'], '');
  o.push(t(450, 390, 'total = 4(−1) + 2(3) = 2', { size: 19, weight: 700, anchor: 'middle' }));
  const n = note(60, 440, 780, [
    'Impulse on A = 4(−1) − 4(3) = −16 N s.   Impulse on B = 2(3) − 2(−5) = +16 N s.',
    'Equal in size and opposite in direction, as Newton’s third law requires: a quick check.',
    ['A sign tells you a wrong guess of direction: v = 3 means B moves right at 3 m s⁻¹.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 440 + n.height + 40, 'Collision: total momentum is conserved', o.join('\n'));
}

// ---------- 3. Ball bouncing on a floor ----------
function bounce() {
  const o = [];
  const floorY = 440, px = 100;
  o.push(line(100, floorY, 800, floorY, C.ink, 5));
  o.push(`<rect x="100" y="${floorY}" width="700" height="14" fill="#d5dedc"/>`);
  o.push(t(450, floorY + 38, 'fixed floor', { size: 16, fill: C.muted, anchor: 'middle' }));
  const y1 = floorY - 2.5 * px, y2 = floorY - 1.6 * px;
  o.push(dot(240, y1, C.mustard, 14));
  o.push(t(264, y1 + 6, 'dropped from rest', { size: 17, fill: C.muted }));
  o.push(arrow(240, y1 + 22, 240, floorY - 6, { color: C.rust, marker: 'ahR', w: 5 }));
  o.push(t(252, floorY - 90, 'just before impact:', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(252, floorY - 68, 'v = 7 m s⁻¹ down', { size: 17, weight: 700, fill: C.rust }));
  o.push(dash(120, y1, 226, y1, C.muted), dash(120, y2, 686, y2, C.muted));
  o.push(arrow(120, (y1 + floorY) / 2, 120, y1 + 4, { color: C.ink, w: 2.5 }), arrow(120, (y1 + floorY) / 2, 120, floorY - 4, { color: C.ink, w: 2.5 }));
  o.push(t(112, (y1 + floorY) / 2 + 6, '2.5 m', { size: 17, weight: 700, anchor: 'end' }));
  o.push(t(112, (y2 + floorY) / 2 + 40, '', { size: 1 }));
  o.push(arrow(700, floorY - 6, 700, y2 + 22, { color: C.tealDark, marker: 'ahT', w: 5 }));
  o.push(dot(700, y2, C.mustard, 14));
  o.push(t(724, y2 + 6, 'rebounds to 1.6 m', { size: 17, fill: C.muted }));
  o.push(t(712, floorY - 90, 'just after impact:', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(712, floorY - 68, 'u = 5.6 m s⁻¹ up', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(dot(480, floorY, '#ffffff', 8));
  o.push(arrow(480, floorY - 14, 480, floorY - 130, { color: C.olive, marker: 'ahO', w: 5 }));
  o.push(t(494, floorY - 70, 'impulse from floor', { size: 17, weight: 700, fill: C.olive }));
  o.push(t(494, floorY - 48, '2.52 N s upwards', { size: 17, weight: 700, fill: C.olive }));
  const n = note(60, 500, 780, [
    'Ball of mass 0.2 kg, up positive. Before: velocity −7. After: velocity +5.6.',
    'Impulse = 0.2(5.6) − 0.2(−7) = 0.2 × 12.6 = 2.52 N s, upwards.',
    ['Treat three stages separately: fall, impact, rise. Do not use conservation with a fixed floor.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 500 + n.height + 40, 'A ball bouncing on a fixed floor', o.join('\n'));
}

export const figures = [
  { name: '01-momentum-signs', after: '## 1. Momentum is a vector, so choose a direction', svg: signs(),
    alt: 'With right taken as positive, a 1200 kg car moving right at 15 metres per second has momentum plus 18 000 newton seconds, and a 0.16 kg ball moving left at 30 metres per second has momentum minus 4.8 newton seconds.',
    caption: 'Momentum carries a sign: right positive gives +18 000 N s for the car and −4.8 N s for the ball.' },
  { name: '02-collision-before-after', after: '## 2. Conservation of momentum for two particles', svg: collision(),
    alt: 'Before and after diagrams of a collision between particle A of 4 kg and particle B of 2 kg. Before: A moves right at 3 metres per second and B moves left at 5 metres per second, total momentum 2. After: A moves left at 1 metre per second and B moves right at 3 metres per second, total momentum 2. Impulses are minus 16 and plus 16 newton seconds.',
    caption: 'Worked example 2: total momentum is 2 before and after; the impulses on A and B are −16 N s and +16 N s.' },
  { name: '03-bounce-impulse', after: '## 4. Direct impact with a fixed surface', svg: bounce(),
    alt: 'A 0.2 kg ball dropped from rest at a height of 2.5 metres reaches the floor at 7 metres per second, rebounds at 5.6 metres per second to a height of 1.6 metres. The impulse from the floor is 2.52 newton seconds upwards.',
    caption: 'Worked example 4: impulse from the floor = 0.2 × (5.6 − (−7)) = 2.52 N s upwards.' },
];
