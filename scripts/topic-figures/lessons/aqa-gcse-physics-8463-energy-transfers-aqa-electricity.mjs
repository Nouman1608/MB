// AQA GCSE Physics 8463, Energy transfers (4.2.4). The National Grid chain.
import { svg, panel, t, arrow } from '../style.mjs';
import { C, box } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-energy-transfers-aqa-electricity';

function grid() {
  const o = [];
  const bw = 140, gap = 40, x0 = 20, y = 120, bh = 90;
  const items = [
    { n: ['Power', 'station'], f: '#efe0a8', sub: [] },
    { n: ['Step-up', 'transformer'], f: C.teal, sub: ['raises the pd'] },
    { n: ['Transmission', 'cables'], f: '#e8eaee', sub: ['high pd,', 'low current'] },
    { n: ['Step-down', 'transformer'], f: C.teal, sub: ['lowers the pd'] },
    { n: ['Homes and', 'consumers'], f: '#efe0a8', sub: ['safe, much', 'lower pd'] },
  ];
  items.forEach((it, i) => {
    const x = x0 + i * (bw + gap);
    o.push(box(x, y, bw, bh, it.f, C.ink, 2.5));
    it.n.forEach((s, k) => o.push(t(x + bw / 2, y + 38 + k * 24, s, { size: 18, weight: 700, anchor: 'middle' })));
    it.sub.forEach((s, k) => o.push(t(x + bw / 2, y + bh + 26 + k * 20, s, { size: 15, anchor: 'middle', fill: C.tealDark, weight: 700 })));
    if (i < 4) o.push(arrow(x + bw + 4, y + bh / 2, x + bw + gap - 4, y + bh / 2, { w: 3.5 }));
  });
  const lines = [
    ['The National Grid in four links', { weight: 700 }],
    '1.  Step-up transformers raise the pd for transmission.',
    '2.  For the same power (P = V I), a higher pd means a lower current.',
    '3.  Lower current means much less heating of the cables (heating power I²R).',
    '4.  Less energy is wasted, so the system is efficient.',
    '     Step-down transformers then reduce the pd for safe domestic use.',
  ];
  o.push(panel(20, 290, 860, 220));
  lines.forEach((l, i) => { const [s, op = {}] = Array.isArray(l) ? l : [l]; o.push(t(44, 326 + i * 32, s, { size: 17, ...op })); });
  return svg(900, 530, 'How the National Grid saves energy', o.join('\n'));
}

export const figures = [
  { name: '01-national-grid', after: '## The National Grid', svg: grid(),
    alt: 'A chain from power station to step-up transformer, transmission cables at high pd and low current, a step-down transformer, and homes at a safe lower pd. Four links explain the efficiency: step-up transformers raise the pd, a higher pd means a lower current for the same power P equals V I, lower current means much less heating of the cables (I squared R), so less energy is wasted.',
    caption: 'National Grid: high pd means low current, so less heating (I²R) in the cables.' },
];
