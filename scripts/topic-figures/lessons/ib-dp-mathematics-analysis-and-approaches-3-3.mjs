// IB AA 3.3: the notes' self-test question 8, two observation points 20 m apart with elevations 45 and 30 degrees.
import { C, S, ibfig, t, line, dash, dot, halo, steps, ck, near, arc, rect } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-3-3';
const gap = 20;
const x = gap / (Math.sqrt(3) - 1);               // from h = x and h = (x + 20)/sqrt3
const h = x;
near(x, 10 * (Math.sqrt(3) + 1), 1e-9); near(h, 27.3, 0.05);
near(Math.atan(h / x) * 180 / Math.PI, 45, 1e-9); near(Math.atan(h / (x + gap)) * 180 / Math.PI, 30, 1e-9);
const k = 7, gy = 410, tx = 500;                   // px per metre, ground level, tower foot
const P1 = [tx - x * k, gy], P2 = [tx - (x + gap) * k, gy], top = [tx, gy - h * k];
const o = [];
o.push(rect(30, gy, 480, 6, '#cbbf9f', C.ink, 1.5));
o.push(rect(tx - 5, top[1], 10, h * k, C.sand, C.ink, 3));
o.push(line(P2[0], P2[1], top[0], top[1], C.blue, 3.5), line(P1[0], P1[1], top[0], top[1], C.rust, 3.5));
o.push(arc(P1[0], P1[1], 56, 0, 45, C.rust, 3), arc(P2[0], P2[1], 90, 0, 30, C.blue, 3));
o.push(halo(P1[0] + 70, P1[1] - 20, '45°', { size: 18, weight: 700, fill: C.rust }));
o.push(halo(P2[0] + 100, P2[1] - 10, '30°', { size: 18, weight: 700, fill: C.blue }));
o.push(dot(P1[0], P1[1], C.mustard, 7), dot(P2[0], P2[1], C.mustard, 7));
o.push(halo(P2[0], gy + 34, 'far point', { size: 16, anchor: 'middle' }), halo(P1[0], gy + 34, 'near point', { size: 16, anchor: 'middle' }));
o.push(`<line x1="${P2[0]}" y1="${gy + 52}" x2="${P1[0] - 14}" y2="${gy + 52}" stroke="${C.ink}" stroke-width="2.5" marker-start="url(#ah)" marker-end="url(#ah)"/>`);
o.push(halo((P1[0] + P2[0]) / 2, gy + 78, '20 m', { size: 17, weight: 700, anchor: 'middle' }));
o.push(halo(tx + 18, (top[1] + gy) / 2, 'h', { size: 22, weight: 700, fill: C.tealDark }));
o.push(`<line x1="${P1[0] + 14}" y1="${gy + 52}" x2="${tx}" y2="${gy + 52}" stroke="${C.tealDark}" stroke-width="2.5" marker-start="url(#ahT)" marker-end="url(#ahT)"/>`);
o.push(halo((P1[0] + 14 + tx) / 2, gy + 78, 'x', { size: 20, weight: 700, fill: C.tealDark, anchor: 'middle' }));
o.push(steps(560, 120, 320, 'Same side, in line', [
  ['Near: tan 45° = h/x, so h = x', { size: 16 }],
  ['Far: tan 30° = h/(x + 20)', { size: 16 }],
  ['h = (x + 20)/√3, so', { size: 16 }],
  ['x = 20/(√3 − 1)', { size: 16 }],
  ['x = 10(√3 + 1)', { size: 16 }],
  ['h = 10(√3 + 1) m, about 27.3 m', { size: 16, weight: 700, fill: C.rust }],
], { size: 17 }).svg);
export const figures = [ibfig('01-two-elevations', '## Elevation and depression',
  S(520, 'A tower seen from two points in line', o.join('\n')),
  'A tower seen from two points on level ground, in line with its foot and 20 metres apart. The elevation is 45 degrees from the nearer point and 30 degrees from the farther point, which gives a height of 10 times root 3 plus 1 metres, about 27.3 metres.',
  'Elevations 45° (nearer) and 30° from two points 20 m apart: h = x = 10(√3 + 1) m, about 27.3 m.')];
