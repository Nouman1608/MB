// IB AA 4.6: the notes' second worked reminder (bus or walk, late or not).
import { C, S, ibfig, t, rect, ck, near, halo, line, key } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-4-6';
const pBus = 0.7, pWalk = 1 - pBus, lateBus = 0.1, lateWalk = 0.4;
near(pWalk, 0.3, 1e-12);
const nb = 1 - lateBus, nw = 1 - lateWalk; near(nb, 0.9, 1e-12); near(nw, 0.6, 1e-12);
const pb_l = pBus * lateBus, pb_n = pBus * nb, pw_l = pWalk * lateWalk, pw_n = pWalk * nw;
near(pb_l, 0.07, 1e-12); near(pw_l, 0.12, 1e-12); near(pb_n, 0.63, 1e-12); near(pw_n, 0.18, 1e-12);
near(pb_l + pb_n + pw_l + pw_n, 1, 1e-12);
const pLate = pb_l + pw_l; near(pLate, 0.19, 1e-12);
const pBusGivenLate = pb_l / pLate; near(pBusGivenLate, 7 / 19, 1e-12); near(pBusGivenLate, 0.368, 5e-4);
const root = [70, 330], n1 = [280, 230], n2 = [280, 430];
const rows = [190, 270, 390, 470];
const o = [];
const L = (a, b, col = C.ink, w = 3) => line(a[0], a[1], b[0], b[1], col, w);
const late = C.rust;
o.push(L(root, n1), L(root, n2));
const ends = [[520, rows[0]], [520, rows[1]], [520, rows[2]], [520, rows[3]]];
o.push(L(n1, ends[0], late, 4), L(n1, ends[1]), L(n2, ends[2], late, 4), L(n2, ends[3]));
const node = (p, c = C.ink) => `<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="${c}"/>`;
o.push(node(root), node(n1), node(n2));
ends.forEach((p) => o.push(node(p)));
const bl = (p, q, txt, upper, col = C.ink) => { const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2; return halo(upper ? mx - 10 : mx + 14, upper ? my - 14 : my + 30, txt, { size: 19, weight: 700, anchor: 'middle', fill: col }); };
o.push(bl(root, n1, '0.7', true), bl(root, n2, '0.3', false));
o.push(bl(n1, ends[0], '0.1', true, late), bl(n1, ends[1], '0.9', false));
o.push(bl(n2, ends[2], '0.4', true, late), bl(n2, ends[3], '0.6', false));
o.push(t(n1[0] - 14, n1[1] - 18, 'Bus', { size: 20, weight: 700, anchor: 'end' }), t(n2[0] - 14, n2[1] + 32, 'Walk', { size: 20, weight: 700, anchor: 'end' }));
const lab = ['Late', 'Not late', 'Late', 'Not late'];
const prod = ['0.7 × 0.1 = 0.07', '0.7 × 0.9 = 0.63', '0.3 × 0.4 = 0.12', '0.3 × 0.6 = 0.18'];
ends.forEach((p, i) => {
  const isLate = i % 2 === 0;
  o.push(t(p[0] + 18, p[1] + 7, lab[i], { size: 19, weight: 700, fill: isLate ? late : C.ink }));
  o.push(t(p[0] + 120, p[1] + 7, prod[i], { size: 18, fill: isLate ? late : C.muted, weight: isLate ? 700 : 400 }));
});
o.push(key(70, 130, [[C.rust, 'paths where she is late']], { size: 17 }));
o.push(t(70, 560, 'P(late) = 0.07 + 0.12 = 0.19', { size: 20, weight: 700, fill: late }));
o.push(t(70, 592, 'P(bus | late) = 0.07/0.19 = 7/19 ≈ 0.368, very different from P(late | bus) = 0.1', { size: 19, weight: 700 }));
export const figures = [ibfig('01-bus-late-tree', '## Tree diagrams',
  S(630, 'Tree diagram: bus or walk, late or not', o.join('\n')),
  'Tree diagram. The first stage is bus with probability 0.7 or walk with probability 0.3. Late has probability 0.1 after the bus and 0.4 after walking. The late paths give 0.07 and 0.12, so P(late) = 0.19 and P(bus given late) = 7/19, about 0.368.',
  'Bus 0.7, walk 0.3; late 0.1 after the bus, 0.4 after walking. P(late) = 0.07 + 0.12 = 0.19, so P(bus | late) = 7/19 ≈ 0.368.')];
