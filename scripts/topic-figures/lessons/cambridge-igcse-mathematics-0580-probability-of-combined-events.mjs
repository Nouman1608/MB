// Cambridge IGCSE Mathematics 0580 probability of combined events: the notes' coin and four-sided spinner reminder.
import { C, S, fig, t, halo, conn, line, ck, near, steps } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-probability-of-combined-events';
export const needles = ['fair coin', 'four-sided spinner', '5/8'];
near(1 / 2 * 1 / 4, 1 / 8, 1e-12); near(1 - 1 / 2 * 3 / 4, 5 / 8, 1e-12);
const o = [];
const R0 = [70, 310];
const N = { H: [330, 210], T: [330, 410] };
const L = { H4: [600, 150], H0: [600, 270], T4: [600, 350], T0: [600, 470] };
const edge = (p, q, lab, col = C.ink, w = 3, dx = 0, dy = -10) => {
  let s = `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  s += halo((p[0] + q[0]) / 2 + dx, (p[1] + q[1]) / 2 + dy, lab, { size: 18, weight: 700, anchor: 'middle', fill: col === C.ink ? C.ink : col });
  return s;
};
o.push(t(450, 118, 'Fair coin, then fair four-sided spinner (1 to 4)', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(edge(R0, N.H, '1/2', C.rust, 5, -20, -8), edge(R0, N.T, '1/2', C.olive, 5, -20, 24));
o.push(edge(N.H, L.H4, '1/4', C.rust, 5, 0, -10), edge(N.H, L.H0, '3/4', C.ink, 3, 6, 24));
o.push(edge(N.T, L.T4, '1/4', C.ink, 3, 6, -12), edge(N.T, L.T0, '3/4', C.olive, 5, 0, 24));
o.push(t(N.H[0] - 6, N.H[1] - 14, 'head', { size: 20, weight: 700, anchor: 'end' }), t(N.T[0] - 6, N.T[1] + 30, 'tail', { size: 20, weight: 700, anchor: 'end' }));
o.push(t(L.H4[0] + 14, L.H4[1] + 6, 'a 4', { size: 19, weight: 700, fill: C.rust }), t(L.H0[0] + 14, L.H0[1] + 6, 'not a 4', { size: 19, weight: 700 }));
o.push(t(L.T4[0] + 14, L.T4[1] + 6, 'a 4', { size: 19, weight: 700 }), t(L.T0[0] + 14, L.T0[1] + 6, 'not a 4', { size: 19, weight: 700, fill: C.olive }));
o.push(t(L.H4[0] + 100, L.H4[1] + 6, '1/2 × 1/4 = 1/8', { size: 18, weight: 700, fill: C.rust }));
o.push(t(L.T0[0] + 126, L.T0[1] + 6, '1/2 × 3/4', { size: 18, weight: 700, fill: C.olive }));
o.push(steps(40, 510, 820, 'Worked reminder', [
  ['P(head and a 4) = 1/2 × 1/4 = 1/8', { fill: C.rust, weight: 700 }],
  ['P(head or 4) = 1 − P(tail and not 4) = 1 − 1/2 × 3/4 = 5/8', { fill: C.olive, weight: 700 }],
], { size: 20 }).svg);
export const figures = [fig('01-coin-and-spinner-tree', '## Tree diagrams',
  S(680, 'A tree diagram for a coin and a spinner', o.join('\n')),
  'A tree diagram. A fair coin gives head or tail with probability 1/2 each; a fair four-sided spinner then gives a 4 with probability 1/4 or not a 4 with probability 3/4. The path head then 4 has probability 1/2 × 1/4 = 1/8. The path tail then not 4 has probability 1/2 × 3/4, so P(head or a 4, or both) = 1 − 1/2 × 3/4 = 5/8.',
  'Coin and spinner: P(head and a 4) = 1/2 × 1/4 = 1/8; P(head or a 4, or both) = 1 − P(tail and not 4) = 1 − 1/2 × 3/4 = 5/8.')];
