// OCR AS Economics H060, Supply and demand and the interaction of markets: equilibrium, shortage and surplus (no numbers).
import { C, svg, t, axes, dash, dot, arrow, mkPlot, lab, stack, adF, asF } from '../_ocr-as-economics-helpers.mjs';
import { crvClip } from '../_ocr-as-economics-adas.mjs';

export const slug = 'ocr-as-level-economics-h060-supply-and-demand-and-the-interaction-of-markets';

function diagram() {
  const p = mkPlot(100, 480, 380, 340);
  const D = adF(0.95, 0.8), S = asF(0.15, 0.7);
  const qe = 0.8 / 1.5, pe = D(qe);
  const o = [axes(p.x0, p.y0, p.w, p.h, 'Quantity', 'Price')];
  o.push(crvClip(p, D, C.blue, 4, 0.05, 0.9, 0.05, 0.95).svg, crvClip(p, S, C.tealDark, 4, 0.05, 0.9, 0.05, 0.95).svg);
  o.push(lab(p.X(0.9) + 8, p.Y(D(0.9)) + 6, 'D', C.blue, 20), lab(p.X(0.9) + 8, p.Y(S(0.9)) + 6, 'S', C.tealDark, 20));
  o.push(dash(p.x0, p.Y(pe), p.X(qe), p.Y(pe), C.muted, 2), dash(p.X(qe), p.Y(pe), p.X(qe), p.y0, C.muted, 2));
  o.push(dot(p.X(qe), p.Y(pe), C.mustard, 9));
  o.push(lab(p.x0 - 10, p.Y(pe) + 6, 'P*', C.ink, 17, 'end'), lab(p.X(qe), p.y0 + 22, 'Q*', C.ink, 17, 'middle'));
  const hi = 0.75, lo = 0.3;
  o.push(arrow(p.X((0.95 - hi) / 0.8) + 4, p.Y(hi), p.X((hi - 0.15) / 0.7) - 4, p.Y(hi), { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(lab(p.X(0.55), p.Y(hi) - 12, 'Excess supply (surplus)', C.rust, 15, 'middle'));
  o.push(arrow(p.X((lo - 0.15) / 0.7) + 4, p.Y(lo), p.X((0.95 - lo) / 0.8) - 4, p.Y(lo), { color: C.olive, marker: 'ahO', w: 4 }));
  o.push(lab(p.X(0.49), p.Y(lo) + 24, 'Excess demand', C.olive, 15, 'end'), lab(p.X(0.49), p.Y(lo) + 44, '(shortage)', C.olive, 15, 'end'));
  const s = stack(540, 108, 340, [
    { title: 'Adjustment chains', body: ['Shortage: price rises, demand contracts, supply extends, until equilibrium.', 'Surplus: price falls, demand extends, supply contracts, until equilibrium.'], fill: C.tealLight, edge: C.tealDark, tsize: 19, bsize: 15 },
    { title: 'Shifts of one curve', body: ['Demand shifts right: higher price and quantity; producer surplus rises.', 'Supply shifts left: higher price, lower quantity; consumer surplus falls.', 'An own-price change moves along a curve; any other change shifts it.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15 },
  ]);
  o.push(s.svg);
  return svg(900, Math.ceil(Math.max(600, s.bottom + 28)), 'Equilibrium and disequilibrium in a market', o.join('\n'));
}

export const figures = [{
  name: '01-equilibrium-shortage-surplus',
  after: '## Disequilibrium and how markets adjust',
  svg: diagram(),
  alt: 'Supply and demand diagram with equilibrium price P* and quantity Q*. At a price above P* supply exceeds demand, giving excess supply (a surplus); at a price below P* demand exceeds supply, giving excess demand (a shortage). Cards give the adjustment chains for a shortage and a surplus and the effect of shifts of one curve.',
  caption: 'Above the equilibrium price there is a surplus and below it a shortage; price changes until quantity demanded equals quantity supplied.',
}];
