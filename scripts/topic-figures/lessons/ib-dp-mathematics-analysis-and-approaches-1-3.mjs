// IB AA 1.3: the notes' worked reminder, u2 = 18 and u4 = 2 gives r = 1/3 or r = -1/3.
import { C, S, ibfig, t, dot, halo, steps, ck, near, ok, frame, sb, xTitle, key } from './_ib-aa-s18.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-1-3';
const r2 = 2 / 18; near(r2, 1 / 9, 1e-12);
const rs = [1 / 3, -1 / 3];
const seqs = rs.map((r) => { const u1 = 18 / r; const u = [1, 2, 3, 4].map((n) => u1 * r ** (n - 1)); return { r, u1, u }; });
for (const s of seqs) { near(s.u[1], 18, 1e-9); near(s.u[3], 2, 1e-9); }
near(seqs[0].u1, 54, 1e-9); near(seqs[1].u1, -54, 1e-9);
near(seqs[0].u[2], 6, 1e-9); near(seqs[1].u[2], -6, 1e-9);
const g = frame({ ox: 90, oy: 270, sx: 80, sy: 2.4, xmin: 0, xmax: 5, ymin: -60, ymax: 60, lx: 1, ly: 20, xl: '', yl: `u${sb('n')}` });
const { X, Y } = g;
const o = [g.base];
const cols = [C.rust, C.blue];
seqs.forEach((s, i) => s.u.forEach((v, j) => { if (!(i === 1 && (j === 1 || j === 3))) o.push(dot(X(j + 1), Y(v), cols[i], i === 1 ? 10 : 9)); }));
// shared points drawn once as two half colours: rust dot with blue ring
for (const j of [1, 3]) o.push(`<circle cx="${X(j + 1)}" cy="${Y(seqs[0].u[j])}" r="14" fill="none" stroke="${C.blue}" stroke-width="4"/>`, dot(X(j + 1), Y(seqs[0].u[j]), C.rust, 9));
o.push(g.labels, xTitle(g, 'n'));
const lab = (n, v, dx, dy, a = 'start') => halo(X(n) + dx, Y(v) + dy, String(Math.round(v)).replace('-', '−'), { size: 17, weight: 700, anchor: a });
o.push(lab(1, 54, 16, 6), lab(3, 6, 16, 6), lab(1, -54, 16, 6), lab(3, -6, 16, 6), lab(2, 18, 0, -20, 'middle'), lab(4, 2, 0, -20, 'middle'));
o.push(steps(540, 125, 340, 'Worked reminder', [
  [`u${sb('2')} = 18 and u${sb('4')} = 2`, { size: 18 }], ['r² = 2/18 = 1/9', { size: 18 }], ['r = 1/3 or r = −1/3', { size: 18, weight: 700 }],
  [`u${sb('1')} = 18/r = 54 or −54`, { size: 18, weight: 700, fill: C.rust }],
], { size: 18 }).svg);
o.push(key(540, 335, [[C.rust, 'r = 1/3']], { size: 17 }), key(540, 365, [[C.blue, 'r = −1/3']], { size: 17 }));
o.push(t(540, 405, `Ringed: the shared terms u${sb('2')} and u${sb('4')}.`, { size: 16, fill: C.muted }));
export const figures = [ibfig('01-two-ratios', '## Question type 1: two terms, two possible ratios',
  S(480, `Two geometric sequences with u${sb('2')} = 18 and u${sb('4')} = 2`, o.join('\n')),
  'Points for two geometric sequences that both have second term 18 and fourth term 2. One has ratio 1/3 and first term 54, the other has ratio −1/3 and first term −54.',
  'u₂ = 18 and u₄ = 2 give r = 1/3 or r = −1/3, so u₁ = 54 or −54: both sequences are valid.')];
