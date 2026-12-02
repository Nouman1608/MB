// Cambridge A Level Economics 9708, 2.3 Price elasticity of supply: shapes of the supply curve.
import { C, svg, line, cap, panel, t } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-price-elasticity-of-supply';

function mini(px, py, title, ctx, drawFn, col = C.rust) {
  const o = [];
  o.push(panel(px, py, 270, 250, '#fff', C.panelEdge));
  o.push(cap(px + 135, py + 28, title, C.ink, 16, 'middle'));
  o.push(t(px + 135, py + 48, ctx, { size: 13, anchor: 'middle', fill: C.muted }));
  const x0 = px + 40, y0 = py + 218;
  o.push(`<line x1="${x0}" y1="${y0}" x2="${x0 + 210}" y2="${y0}" stroke="${C.ink}" stroke-width="2.5" marker-end="url(#ah)"/>`);
  o.push(`<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - 140}" stroke="${C.ink}" stroke-width="2.5" marker-end="url(#ah)"/>`);
  o.push(t(x0 + 208, y0 + 20, 'Q', { size: 14, weight: 700, anchor: 'end' }));
  o.push(t(x0 - 8, y0 - 134, 'P', { size: 14, weight: 700, anchor: 'end' }));
  o.push(drawFn(x0, y0, col));
  return o.join('');
}

function shapes() {
  const o = [];
  o.push(mini(30, 118, 'Perfectly inelastic: PES = 0', 'Seats at one performance', (x, y, c) => line(x + 110, y, x + 110, y - 126, c, 5) + cap(x + 120, y - 118, 'S', c, 18)));
  o.push(mini(315, 118, 'Inelastic: 0 to 1', 'Tree crops, fresh fish (short run)', (x, y, c) => line(x + 50, y, x + 140, y - 126, c, 5) + cap(x + 146, y - 118, 'S', c, 18)));
  o.push(mini(600, 118, 'Unitary: PES = 1', 'Straight line through the origin', (x, y, c) => line(x, y, x + 150, y - 126, c, 5) + cap(x + 156, y - 118, 'S', c, 18)));
  o.push(mini(172, 388, 'Elastic: above 1', 'Factory goods with spare capacity', (x, y, c) => line(x, y - 40, x + 170, y - 106, c, 5) + cap(x + 176, y - 102, 'S', c, 18)));
  o.push(mini(457, 388, 'Perfectly elastic: infinite', 'Digital copies at near-zero extra cost', (x, y, c) => line(x, y - 70, x + 190, y - 70, c, 5) + cap(x + 196, y - 64, 'S', c, 18)));
  o.push(t(450, 674, 'Normally positive: price and quantity supplied move in the same direction.', { size: 16, anchor: 'middle', fill: C.tealDark, weight: 700 }));
  return svg(900, 700, 'Supply curves for each value of PES', o.join('\n'));
}

export const figures = [
  { name: '01-pes-curve-shapes', after: '## Size and sign of the coefficient', svg: shapes(),
    alt: 'Five supply curves. PES of 0: a vertical line, for example seats at one performance. PES between 0 and 1: a steep line that meets the quantity axis. PES of 1: any straight line through the origin. PES above 1: a shallower line that meets the price axis. PES infinite: a horizontal line.',
    caption: 'Vertical for PES = 0, steep when inelastic, through the origin when unitary, shallow when elastic, horizontal when infinite.' },
];
