// OCR AS Economics H060, Alternative methods of government intervention: indirect tax diagram plus the diagram rules (no figures, as lesson and notes use different markets).
import { C, svg, t, axes, dash, line, dot, rect, mkPlot, lab, stack } from '../_ocr-as-economics-helpers.mjs';

export const slug = 'ocr-as-level-economics-h060-alternative-methods-of-government-intervention';

function diagram() {
  const p = mkPlot(100, 470, 380, 330);
  // D: P = 0.95 - 0.75Q ; S: P = 0.15 + 0.75Q ; tax shift up by 0.2
  const D = (u) => 0.95 - 0.75 * u, S = (u) => 0.15 + 0.75 * u, T = (u) => 0.35 + 0.75 * u;
  const e0 = 0.8 / 1.5, e1 = 0.6 / 1.5; // 0.5333, 0.4
  const o = [axes(p.x0, p.y0, p.w, p.h, 'Quantity', 'Price')];
  // tax revenue rectangle (new quantity x tax per unit)
  o.push(rect(p.X(0), p.Y(T(e1)), p.X(e1) - p.X(0), p.Y(S(e1)) - p.Y(T(e1)), '#f3d9c8', C.rust, 2));
  o.push(line(p.X(0.05), p.Y(D(0.05)), p.X(0.95), p.Y(D(0.95)), C.blue, 4));
  o.push(line(p.X(0.03), p.Y(S(0.03)), p.X(0.9), p.Y(S(0.9)), C.tealDark, 4));
  o.push(line(p.X(0.03), p.Y(T(0.03)), p.X(0.8), p.Y(T(0.8)), C.rust, 4));
  o.push(lab(p.X(0.95) + 8, p.Y(D(0.95)) + 6, 'D', C.blue, 20));
  o.push(lab(p.X(0.9) + 8, p.Y(S(0.9)) + 6, 'S', C.tealDark, 20));
  o.push(lab(p.X(0.8) + 8, p.Y(T(0.8)) + 6, 'S + tax', C.rust, 18));
  // guides
  o.push(dash(p.x0, p.Y(D(e0)), p.X(e0), p.Y(D(e0)), C.muted, 2), dash(p.X(e0), p.Y(D(e0)), p.X(e0), p.y0, C.muted, 2));
  o.push(dash(p.x0, p.Y(T(e1)), p.X(e1), p.Y(T(e1)), C.muted, 2), dash(p.X(e1), p.Y(T(e1)), p.X(e1), p.y0, C.muted, 2));
  o.push(dash(p.x0, p.Y(S(e1)), p.X(e1), p.Y(S(e1)), C.muted, 2));
  o.push(dot(p.X(e0), p.Y(D(e0)), C.mustard), dot(p.X(e1), p.Y(T(e1)), C.mustard), dot(p.X(e1), p.Y(S(e1)), '#ffffff', 7));
  o.push(lab(p.x0 - 10, p.Y(T(e1)) + 6, 'Pb', C.ink, 17, 'end'), lab(p.x0 - 10, p.Y(D(e0)) + 6, 'P1', C.ink, 17, 'end'), lab(p.x0 - 10, p.Y(S(e1)) + 6, 'Ps', C.ink, 17, 'end'));
  o.push(lab(p.X(e1), p.y0 + 22, 'Q2', C.ink, 17, 'middle'), lab(p.X(e0), p.y0 + 22, 'Q1', C.ink, 17, 'middle'));
  o.push(t(p.X(0.02) + 8, p.Y(0.575), 'Tax revenue', { size: 14, weight: 700, fill: C.rust }));
  const s = stack(520, 108, 360, [
    { title: 'Indirect tax: supply shifts up', body: ['Supply shifts up by the tax per unit.', 'Pb is the price buyers pay; Ps is the price sellers keep.', 'Tax revenue is the tax per unit times the new quantity Q2.'], fill: C.tealLight, edge: C.tealDark, tsize: 19, bsize: 15 },
    { title: 'What moves for each method', body: ['Subsidy: supply shifts down by the subsidy per unit.', 'Maximum price: a horizontal line below equilibrium gives a shortage.', 'Minimum price: a horizontal line above equilibrium gives a surplus.', 'Buffer stock: a band with a floor and a ceiling; the agency buys at the floor and sells at the ceiling.', 'Permits: vertical supply of permits at the cap; demand for permits sets the permit price.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15 },
  ]);
  o.push(s.svg);
  return svg(900, Math.ceil(Math.max(580, s.bottom + 28)), 'How an indirect tax shifts supply', o.join('\n'));
}

export const figures = [{
  name: '01-indirect-tax-and-diagram-rules',
  after: '## 1. Indirect taxation',
  svg: diagram(),
  alt: 'Supply and demand diagram. An indirect tax shifts the supply curve S up to S plus tax, raising the price buyers pay from P1 to Pb and cutting quantity from Q1 to Q2. Price kept by sellers Ps lies below P1. A shaded rectangle shows tax revenue as tax per unit times the new quantity. A card summarises what moves for subsidies, maximum and minimum prices, buffer stocks and permits.',
  caption: 'An indirect tax shifts supply up by the tax per unit; tax revenue is the tax per unit times the new quantity.',
}];
