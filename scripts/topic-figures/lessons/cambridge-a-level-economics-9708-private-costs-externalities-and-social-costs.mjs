// Cambridge A Level Economics 9708, 7.4 Externalities: a negative externality of production and its deadweight welfare loss.
import { C, svg, axes, line, dash, dot, cap, t, panel, area } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-private-costs-externalities-and-social-costs';

function negative() {
  const o = [];
  const x0 = 90, y0 = 500, w = 470, h = 360;
  const X = (u) => x0 + u, Y = (v) => y0 - v;
  const mpb = (u) => 300 - 0.8 * u, mpc = (u) => 40 + u, msc = (u) => 110 + u;
  o.push(axes(x0, y0, w, h, 'Quantity', 'Costs and benefits'));
  const qo = 105.6, qm = 144.4;
  o.push(area([[X(qo), Y(mpb(qo))], [X(qm), Y(msc(qm))], [X(qm), Y(mpb(qm))]], C.rust, 0.45, C.rust));
  o.push(line(X(20), Y(mpb(20)), X(330), Y(mpb(330)), C.blue, 4.5));
  o.push(cap(X(334), Y(mpb(330)) + 4, 'MPB = MSB', C.blue, 16));
  o.push(line(X(20), Y(mpc(20)), X(250), Y(mpc(250)), C.olive, 4.5));
  o.push(cap(X(254), Y(mpc(250)) + 4, 'MPC', C.olive, 17));
  o.push(line(X(20), Y(msc(20)), X(215), Y(msc(215)), C.rust, 4.5));
  o.push(cap(X(219), Y(msc(215)) + 4, 'MSC', C.rust, 17));
  o.push(dash(X(qo), Y(mpb(qo)), X(qo), y0)); o.push(dash(X(qm), Y(msc(qm)), X(qm), y0));
  o.push(dot(X(qo), Y(mpb(qo)), C.mustard, 8)); o.push(dot(X(qm), Y(mpb(qm)), C.mustard, 8));
  o.push(t(X(qo), y0 + 26, 'Q optimum', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(X(qm) + 6, y0 + 46, 'Q market', { size: 15, weight: 700, anchor: 'middle' }));
  // side panel
  o.push(panel(640, 140, 235, 330, '#fff', C.panelEdge));
  const L = [
    ['Negative production', 700, C.ink], ['externality', 700, C.ink], ['', 400, C.ink],
    ['The producer counts', 400, C.ink], ['only private costs, so', 400, C.ink], ['MSC lies above MPC.', 400, C.ink], ['', 400, C.ink],
    ['Market: MPB = MPC.', 700, C.olive], ['Optimum: MSB = MSC.', 700, C.rust], ['', 400, C.ink],
    ['Market output is above', 400, C.ink], ['the optimum. The shaded', 400, C.ink], ['triangle between MSB and', 400, C.ink], ['MSC is the welfare loss.', 400, C.ink],
  ];
  L.forEach(([s, wt, fl], i) => s && o.push(t(656, 172 + i * 22, s, { size: 15, weight: wt, fill: fl })));
  return svg(900, 590, 'A negative externality of production', o.join('\n'));
}

export const figures = [
  { name: '01-negative-externality', after: '## 7.4.5 What the deadweight welfare loss means', svg: negative(),
    alt: 'Cost and benefit diagram for a negative production externality. MSC lies above MPC. The market output where MPB equals MPC is above the optimum where MSB equals MSC. The deadweight welfare loss is the triangle between MSB and MSC from the optimum quantity to the market quantity.',
    caption: 'With MSC above MPC the market produces too much; the welfare loss is the triangle between MSB and MSC.' },
];
