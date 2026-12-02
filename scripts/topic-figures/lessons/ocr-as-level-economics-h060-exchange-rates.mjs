// OCR AS Economics H060, Exchange rates: floating-system determination (no numbers).
import { C, svg, t, axesLow, dash, dot, arrow, mkPlot, lab, stack } from '../_ocr-as-economics-helpers.mjs';
import { crvClip } from '../_ocr-as-economics-adas.mjs';
import { adF, asF, cross } from '../_ocr-as-economics-helpers.mjs';

export const slug = 'ocr-as-level-economics-h060-exchange-rates';

function diagram() {
  const p = mkPlot(120, 480, 360, 330);
  const D = adF(0.95, 0.8), D1 = adF(0.95, 0.8, 0.2), S = asF(0.15, 0.8);
  const e0 = cross(D, S), e1 = cross(D1, S);
  const o = [axesLow(p.x0, p.y0, p.w, p.h, 'Quantity of the currency', 'Price of the currency in another currency')];
  o.push(crvClip(p, D, C.blue, 4, 0.05, 0.9, 0.05, 0.95).svg, crvClip(p, D1, C.rust, 4, 0.25, 0.95, 0.05, 0.95).svg, crvClip(p, S, C.tealDark, 4, 0.05, 0.9, 0.05, 0.95).svg);
  o.push(lab(p.X(0.9) + 8, p.Y(D(0.9)) + 6, 'D', C.blue, 20), lab(p.X(0.95) + 8, p.Y(D1(0.95)) + 6, 'D1', C.rust, 20), lab(p.X(0.9) + 8, p.Y(S(0.9)) + 6, 'S', C.tealDark, 20));
  for (const e of [e0, e1]) {
    o.push(dash(p.x0, p.Y(e.v), p.X(e.u), p.Y(e.v), C.muted, 2), dash(p.X(e.u), p.Y(e.v), p.X(e.u), p.y0, C.muted, 2));
    o.push(dot(p.X(e.u), p.Y(e.v), C.mustard, 8));
  }
  o.push(lab(p.x0 - 10, p.Y(e0.v) + 6, 'R1', C.ink, 17, 'end'), lab(p.x0 - 10, p.Y(e1.v) + 6, 'R2', C.ink, 17, 'end'));
  o.push(lab(p.X(e0.u), p.y0 + 22, 'Q1', C.ink, 17, 'end'), lab(p.X(e1.u), p.y0 + 22, 'Q2', C.ink, 17, 'start'));
  o.push(arrow(p.X(0.25), p.Y(0.8), p.X(0.36), p.Y(0.8), { color: C.rust, marker: 'ahR', w: 4 }));
  const s = stack(540, 108, 340, [
    { title: 'Floating system', body: ['Demand for and supply of the currency set the rate. A rightward shift of demand raises the rate: appreciation (R1 to R2).'], fill: C.tealLight, edge: C.tealDark, tsize: 19, bsize: 15 },
    { title: 'What shifts the curves', body: ['Demand rises: higher relative interest rates, stronger export demand, inward investment, tourism into the country. The currency appreciates.', 'Demand falls: lower relative interest rates, recession abroad, loss of confidence. It depreciates.', 'Supply rises: residents buy more imports or foreign assets; speculators sell. It depreciates.', 'Supply falls: residents cut imports or bring savings home. It appreciates.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15 },
  ]);
  o.push(s.svg);
  return svg(900, Math.ceil(Math.max(600, s.bottom + 28)), 'A floating exchange rate', o.join('\n'));
}

export const figures = [{
  name: '01-floating-exchange-rate',
  after: '## 3. Determination in a floating system',
  svg: diagram(),
  alt: 'Demand and supply diagram for a currency, with the vertical axis showing the price of the currency in another currency. Demand shifts right from D to D1, so the exchange rate rises from R1 to R2, an appreciation. Cards explain what shifts demand and supply and the effect on the rate.',
  caption: 'In a floating system demand for and supply of the currency set the rate; a rightward shift of demand raises it (appreciation).',
}];
