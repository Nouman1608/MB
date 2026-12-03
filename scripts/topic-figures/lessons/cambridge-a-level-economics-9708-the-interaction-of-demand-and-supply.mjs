// Cambridge A Level Economics 9708, 2.4 The interaction of demand and supply: equilibrium and disequilibrium.
import { C, svg, axes, line, dash, dot, cap, t, panel, arr, halo } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-the-interaction-of-demand-and-supply';

function equilibrium() {
  const o = [];
  const x0 = 90, y0 = 500, w = 440, h = 370;
  const X = (u) => x0 + u, Y = (v) => y0 - v;
  const d = (u) => 300 - 0.8 * u, s = (u) => 40 + 0.8 * u;
  o.push(axes(x0, y0, w, h, 'Quantity', 'Price'));
  o.push(line(X(40), Y(d(40)), X(330), Y(d(330)), C.blue, 4.5)); o.push(cap(X(334), Y(d(330)) + 4, 'D', C.blue, 20));
  o.push(line(X(40), Y(s(40)), X(330), Y(s(330)), C.rust, 4.5)); o.push(cap(X(334), Y(s(330)) + 4, 'S', C.rust, 20));
  o.push(dot(X(162.5), Y(170), C.mustard, 9));
  o.push(dash(x0, Y(170), X(162.5), Y(170))); o.push(dash(X(162.5), Y(170), X(162.5), y0));
  o.push(t(x0 - 10, Y(170) + 5, 'P*', { size: 16, weight: 700, anchor: 'end' }));
  o.push(t(X(162.5), y0 + 24, 'Q*', { size: 16, weight: 700, anchor: 'middle' }));
  // price above equilibrium
  const ph = 240, pl = 100;
  const qdH = (300 - ph) / 0.8, qsH = (ph - 40) / 0.8;
  o.push(dash(x0, Y(ph), X(qsH), Y(ph), C.rust, 2));
  o.push(dot(X(qdH), Y(ph), C.blue, 6)); o.push(dot(X(qsH), Y(ph), C.rust, 6));
  o.push(arr(X(qdH) + 8, Y(ph) - 14, X(qsH) - 8, Y(ph) - 14, 'rust'));
  o.push(cap(X(qdH) - 4, Y(ph) - 26, 'Excess supply (surplus)', C.rust, 15));
  o.push(t(x0 - 10, Y(ph) + 5, 'High', { size: 14, weight: 700, anchor: 'end' }));
  // price below equilibrium
  const qdL = (300 - pl) / 0.8, qsL = (pl - 40) / 0.8;
  o.push(dash(x0, Y(pl), X(qdL), Y(pl), C.tealDark, 2));
  o.push(dot(X(qsL), Y(pl), C.rust, 6)); o.push(dot(X(qdL), Y(pl), C.blue, 6));
  o.push(arr(X(qsL) + 8, Y(pl) + 20, X(qdL) - 8, Y(pl) + 20, 'teal'));
  o.push(halo(X(155), Y(pl) + 56, 'Excess demand', { size: 15, fill: C.tealDark, anchor: 'end' }));
  o.push(halo(X(155), Y(pl) + 74, '(shortage)', { size: 15, fill: C.tealDark, anchor: 'end' }));
  o.push(t(x0 - 10, Y(pl) + 5, 'Low', { size: 14, weight: 700, anchor: 'end' }));
  // adjustment panel
  o.push(panel(630, 140, 250, 340, '#fff', C.panelEdge));
  const L = [
    ['Price above equilibrium', 700, C.rust], ['Excess supply: price is', 400, C.ink], ['cut. Quantity demanded', 400, C.ink], ['extends, quantity supplied', 400, C.ink], ['contracts.', 400, C.ink], ['', 400, C.ink],
    ['Price below equilibrium', 700, C.tealDark], ['Excess demand: price is', 400, C.ink], ['bid up. Quantity demanded', 400, C.ink], ['contracts, quantity supplied', 400, C.ink], ['extends.', 400, C.ink], ['', 400, C.ink],
    ['The curves do not shift:', 700, C.ink], ['only movements along them.', 700, C.ink],
  ];
  L.forEach(([sx, wt, fl], i) => sx && o.push(t(646, 172 + i * 22, sx, { size: 14.5, weight: wt, fill: fl })));
  return svg(900, 570, 'Equilibrium and disequilibrium', o.join('\n'));
}

export const figures = [
  { name: '01-equilibrium-disequilibrium', after: '## Equilibrium and disequilibrium', svg: equilibrium(),
    alt: 'Supply and demand diagram with equilibrium price P* and quantity Q*. At a price above equilibrium, quantity supplied exceeds quantity demanded: excess supply, and the price is cut. At a price below equilibrium, quantity demanded exceeds quantity supplied: excess demand, and the price is bid up. The curves do not shift during adjustment.',
    caption: 'Above equilibrium there is excess supply, below it excess demand; price adjusts along fixed curves.' },
];
