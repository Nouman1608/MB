// Figure for Cambridge A Level Mathematics 9709, 4.4 Newton's laws of motion: two particles over a smooth pulley (the notes' standard equations).
import { svg, panel, t, C, arrow } from '../style.mjs';
import { rect, line } from '../shapes.mjs';
import { W } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-newtons-laws-of-motion';

const mt = (s, rest) => `m<tspan dy="5" font-size="14">${s}</tspan><tspan dy="-5">${rest}</tspan>`;
const mg = (s) => mt(s, 'g');

function pulley() {
  const o = [];
  const px = 320, py = 200, pr = 60;
  const lx = px - pr, rx = px + pr;
  // support and pulley
  o.push(line(px - 90, 112, px + 90, 112, C.ink, 6));
  o.push(line(px, 112, px, py, C.ink, 5));
  o.push(`<circle cx="${px}" cy="${py}" r="${pr}" fill="#ffffff" stroke="${C.ink}" stroke-width="5"/>`);
  o.push(`<circle cx="${px}" cy="${py}" r="8" fill="${C.ink}"/>`);
  // string
  const aTop = 400, bTop = 330;
  o.push(line(lx, py, lx, aTop, C.olive, 4), line(rx, py, rx, bTop, C.olive, 4));
  // masses: A (heavier, goes down) and B (goes up)
  o.push(rect(lx - 45, aTop, 90, 70, C.sand, C.ink, 3, 8), t(lx, aTop + 44, 'A', { size: 26, weight: 700, anchor: 'middle' }));
  o.push(rect(rx - 40, bTop, 80, 56, C.teal, C.ink, 3, 8), t(rx, bTop + 38, 'B', { size: 24, weight: 700, anchor: 'middle' }));
  // tension arrows (same T at both ends of a light string)
  o.push(arrow(lx - 22, aTop - 2, lx - 22, aTop - 62, { color: C.olive, w: 4, marker: 'ahO' }));
  o.push(t(lx - 32, aTop - 30, 'T', { size: 20, weight: 700, fill: C.olive, anchor: 'end' }));
  o.push(arrow(rx + 22, bTop - 2, rx + 22, bTop - 62, { color: C.olive, w: 4, marker: 'ahO' }));
  o.push(t(rx + 34, bTop - 30, 'T', { size: 20, weight: 700, fill: C.olive }));
  // weights
  o.push(arrow(lx, aTop + 70, lx, aTop + 150, { color: C.blue, w: 4, marker: 'ah' }));
  o.push(t(lx + 12, aTop + 130, mg('A'), { size: 18, weight: 700, fill: C.blue }));
  o.push(arrow(rx, bTop + 56, rx, bTop + 120, { color: C.blue, w: 4, marker: 'ah' }));
  o.push(t(rx + 12, bTop + 106, mg('B'), { size: 18, weight: 700, fill: C.blue }));
  // accelerations
  o.push(arrow(lx - 80, aTop + 20, lx - 80, aTop + 80, { color: C.rust, w: 4, marker: 'ahR' }));
  o.push(t(lx - 90, aTop + 56, 'a', { size: 20, weight: 700, fill: C.rust, anchor: 'end', italic: true }));
  o.push(arrow(rx + 80, bTop + 50, rx + 80, bTop - 10, { color: C.rust, w: 4, marker: 'ahR' }));
  o.push(t(rx + 92, bTop + 26, 'a', { size: 20, weight: 700, fill: C.rust, italic: true }));
  o.push(t(px, 590, 'A is the heavier particle, so A accelerates down and B up.', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(px, 614, 'The same acceleration a for both, since the string stays taut.', { size: 15, anchor: 'middle', fill: C.muted }));
  // equations
  const ex = 560;
  o.push(panel(ex, 130, 300, 400));
  const L = (y, s, o2 = {}) => t(ex + 18, y, s, { size: 17, ...o2 });
  o.push(L(166, 'Pulley, hanging A (heavier)', { weight: 700 }));
  o.push(L(190, 'and B:', { weight: 700 }));
  o.push(L(238, `${mg('A')} − T = ${mt('A', ' a')}`, { size: 20, weight: 700, fill: C.blue }));
  o.push(L(238 + 40, `T − ${mg('B')} = ${mt('B', ' a')}`, { size: 20, weight: 700, fill: C.blue }));
  o.push(L(358, 'Same T on both ends of a', { fill: C.olive, weight: 700 }));
  o.push(L(382, 'light string.', { fill: C.olive, weight: 700 }));
  o.push(L(430, 'Newton’s second law: the', { fill: C.muted, size: 15 }));
  o.push(L(452, 'resultant force in the direction', { fill: C.muted, size: 15 }));
  o.push(L(474, 'of acceleration is ma.', { fill: C.muted, size: 15 }));
  return svg(W, 640, 'Two particles over a smooth pulley', o.join('\n'));
}

export const figures = [
  { name: '01-connected-particles-pulley', after: '## Connected particles over a pulley', svg: pulley(),
    alt: 'Two particles A and B hanging on either side of a smooth pulley, joined by a light string with the same tension T at both ends. A is heavier and accelerates down; B accelerates up, both with acceleration a. The equations are m A g minus T equals m A a for A, and T minus m B g equals m B a for B.',
    caption: 'Resolve for each particle in the direction of its acceleration: m_A g − T = m_A a and T − m_B g = m_B a.' },
];
