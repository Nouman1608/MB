// Figure for OxfordAQA A-level Chemistry 9620 3.1.6.4 Effect of concentration and pressure: product-time curves, excess vs limiting reactant.
import { C, t, tc, rect, finish, path, ax, dash } from './_oxa-chem-g2-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-6-4';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 500, '#ffffff', C.panelEdge, 2.5, 14));
  const x0 = 130, y0 = 520, W = 620, H = 280;
  const curve = (ymax, tau, col, dsh) => {
    let d = `M${x0},${y0}`;
    for (let u = 0; u <= 1.0001; u += 0.01) d += ` L${(x0 + u * W).toFixed(1)},${(y0 - H * ymax * (1 - Math.exp(-u / tau))).toFixed(1)}`;
    return `<path d="${d}" fill="none" stroke="${col}" stroke-width="4.5" stroke-linecap="round"${dsh ? ' stroke-dasharray="12 8"' : ''}/>`;
  };
  ax(o, x0, y0, W + 60, 360, 'Time', 'Amount of product formed');
  o.push(curve(0.9, 0.12, C.ink, false));
  o.push(curve(0.9, 0.25, C.rust, true));
  o.push(curve(0.45, 0.25, C.tealDark, false));
  // key
  o.push(`<line x1="150" y1="162" x2="200" y2="162" stroke="${C.ink}" stroke-width="4.5"/>`); o.push(t(212, 168, 'original experiment', { size: 16 }));
  o.push(`<line x1="150" y1="190" x2="200" y2="190" stroke="${C.rust}" stroke-width="4.5" stroke-dasharray="12 8"/>`); o.push(t(212, 196, 'lower concentration of a reactant in excess', { size: 16 }));
  o.push(`<line x1="150" y1="218" x2="200" y2="218" stroke="${C.tealDark}" stroke-width="4.5"/>`); o.push(t(212, 224, 'lower concentration of the limiting reactant', { size: 16 }));
  o.push(t(x0 + W * 0.5, y0 - H * 0.9 - 14, 'same final amount', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(x0 + W * 0.42, y0 - H * 0.45 - 14, 'smaller final amount', { size: 16, weight: 700, fill: C.tealDark }));
  return finish(o, 610, 'Concentration and the product–time graph', ['Lower concentration gives a less steep initial gradient. The final amount is unchanged if the reactant that was diluted is in excess, but smaller if it is the limiting reactant.']);
}
export const figures = [{ name: '01-product-time-graph', after: '## Why the rate falls as a reaction proceeds', svg: fig(),
  alt: 'Graph of amount of product against time with three curves. The original experiment rises steeply to a plateau. Lowering the concentration of a reactant in excess gives a less steep curve that reaches the same final amount. Lowering the concentration of the limiting reactant gives a less steep curve that levels off at a smaller final amount.',
  caption: 'Lower concentration: less steep at the start. Final amount unchanged if the reactant is in excess, smaller if it is limiting.' }];
