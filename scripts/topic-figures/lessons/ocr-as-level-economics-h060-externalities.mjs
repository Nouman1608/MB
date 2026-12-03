// OCR AS Economics H060, Externalities: the four cases on small diagrams (no numbers; lesson and notes use different worked examples).
import { C, svg, t, panel, axes, dash, line, mkPlot, lab, path } from '../_ocr-as-economics-helpers.mjs';

export const slug = 'ocr-as-level-economics-h060-externalities';

const B = 0.15; // external cost or benefit per unit (plot space)
const cases = [
  { title: 'Negative production externality', sub: 'MSC above MPC: overproduction', ben: ['MPB = MSB', 0.95, 0.8, 0], cost: [['MPC', 0.15, 0.7], ['MSC', 0.3, 0.7]], qm: 0.15, kind: 'np' },
  { title: 'Negative consumption externality', sub: 'MSB below MPB: overconsumption', ben: null, kind: 'nc' },
  { title: 'Positive production externality', sub: 'MSC below MPC: underproduction', kind: 'pp' },
  { title: 'Positive consumption externality', sub: 'MSB above MPB: underconsumption', kind: 'pc' },
];
// curves as {label, a, b} meaning v = a + b*u (supply-type, b>0) or v = a - b*u (benefit-type, b>0 with sign flag)
function spec(kind) {
  const dn = (a) => ({ a, b: -0.8 }), up = (a) => ({ a, b: 0.7 });
  if (kind === 'np') return { curves: [['MPB = MSB', dn(0.95), C.blue, 'ben'], ['MPC', up(0.15), C.tealDark, 'cost'], ['MSC', up(0.3), C.rust, 'cost']], privB: dn(0.95), socB: dn(0.95), privC: up(0.15), socC: up(0.3) };
  if (kind === 'nc') return { curves: [['MPB', dn(0.95), C.blue, 'ben'], ['MSB', dn(0.8), C.rust, 'ben'], ['MPC = MSC', up(0.15), C.tealDark, 'cost']], privB: dn(0.95), socB: dn(0.8), privC: up(0.15), socC: up(0.15) };
  if (kind === 'pp') return { curves: [['MPB = MSB', dn(0.95), C.blue, 'ben'], ['MPC', up(0.3), C.tealDark, 'cost'], ['MSC', up(0.15), C.rust, 'cost']], privB: dn(0.95), socB: dn(0.95), privC: up(0.3), socC: up(0.15) };
  return { curves: [['MPB', dn(0.95), C.blue, 'ben'], ['MSB', dn(1.1), C.rust, 'ben'], ['MPC = MSC', up(0.15), C.tealDark, 'cost']], privB: dn(0.95), socB: dn(1.1), privC: up(0.15), socC: up(0.15) };
}
const at = (c, u) => c.a + c.b * u;
const solve = (b, c) => (c.a - b.a) / (b.b - c.b);

function panelFor(x, y, w, h, cs) {
  const s = spec(cs.kind);
  const p = mkPlot(x + 64, y + h - 52, w - 160, h - 52 - 96);
  const qm = solve(s.privB, s.privC), qo = solve(s.socB, s.socC);
  const o = [panel(x, y, w, h), t(x + w / 2, y + 30, cs.title, { size: 20, weight: 700, anchor: 'middle' }), t(x + w / 2, y + 54, cs.sub, { size: 15, fill: C.muted, anchor: 'middle' })];
  o.push(axes(p.x0, p.y0, p.w, p.h, 'Quantity', 'Price, cost, benefit'));
  // welfare loss triangle between social curves over [qm, qo]
  const lo = Math.min(qm, qo), hi = Math.max(qm, qo);
  const tri = (() => {
    const vtx = [];
    // vertices: at the social optimum (both social curves meet) and at the market quantity on each social curve
    vtx.push([qo, at(s.socB, qo)], [qm, at(s.socB, qm)], [qm, at(s.socC, qm)]);
    return vtx;
  })();
  o.push(path(`M${tri.map(([u, v]) => `${p.X(u).toFixed(1)},${p.Y(v).toFixed(1)}`).join(' L')} Z`, { fill: '#f3d9c8', stroke: C.rust, w: 2 }));
  for (const [name, c, col, type] of s.curves) {
    const u1 = type === 'ben' ? 0.88 : 0.88;
    const u0 = c.b < 0 ? Math.max(0.05, (c.a - 0.95) / -c.b) : 0.05;
    o.push(line(p.X(u0), p.Y(at(c, u0)), p.X(u1), p.Y(at(c, u1)), col, 4));
    o.push(lab(p.X(u1) + 8, p.Y(at(c, u1)) + 6, name, col, 15));
  }
  for (const q of [qm, qo]) o.push(dash(p.X(q), p.Y(at(q === qm ? s.privB : s.socB, q)), p.X(q), p.y0, C.muted, 2));
  const first = qm < qo ? [qm, 'Qm', 'end', qo, 'Qopt', 'start'] : [qo, 'Qopt', 'end', qm, 'Qm', 'start'];
  o.push(lab(p.X(first[0]) + (first[2] === 'end' ? 6 : -6), p.y0 + 22, first[1], C.ink, 15, first[2]));
  o.push(lab(p.X(first[3]) + (first[5] === 'end' ? 6 : -6), p.y0 + 22, first[4], C.ink, 15, first[5]));
  return o.join('\n');
}

function diagram() {
  const w = 430, h = 330, x1 = 15, x2 = 455, y1 = 110, y2 = y1 + h + 14;
  const o = [t(450, 92, 'Shaded triangle: welfare loss between the social curves, from Qopt to Qm', { size: 17, fill: C.muted, anchor: 'middle' })];
  cases.forEach((c, i) => o.push(panelFor(i % 2 ? x2 : x1, i < 2 ? y1 : y2, w, h, c)));
  return svg(900, y2 + h + 20, 'Externalities: the four cases', o.join('\n'));
}

export const figures = [{
  name: '01-four-externality-cases',
  after: '## 1. What an externality is',
  svg: diagram(),
  alt: 'Four small diagrams. Negative production externality: MSC above MPC, market output above the optimum, overproduction. Negative consumption externality: MSB below MPB, overconsumption. Positive production externality: MSC below MPC, market output below the optimum, underproduction. Positive consumption externality: MSB above MPB, underconsumption. Each shows a shaded welfare loss triangle between the social curves.',
  caption: 'Production externalities move the cost curve and consumption externalities move the benefit curve; the shaded triangle is the welfare loss.',
}];
