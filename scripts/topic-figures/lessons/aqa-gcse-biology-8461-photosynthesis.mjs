// AQA GCSE Biology 4.4.1: the photosynthesis equation and the four factors (notes).
import { C, svg, t } from '../style.mjs';
import { card } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-photosynthesis';
function build() {
  const W = 1000; let o = '';
  const y = 130, h = 120, bw = 190;
  const xs = [30, 260, 580, 800];
  const box = (x, head, body, fill) => { o += card(x, y, bw, { head, body, fill, size: 18, h }).svg; };
  box(xs[0], 'Carbon dioxide', 'CO₂', C.tealLight);
  box(xs[1], 'Water', 'H₂O', C.tealLight);
  box(xs[2], 'Glucose', 'C₆H₁₂O₆', C.cream);
  box(xs[3], 'Oxygen', 'O₂', C.cream);
  o += t(245, y + 72, '+', { size: 36, weight: 700, anchor: 'middle' });
  o += t(785, y + 72, '+', { size: 36, weight: 700, anchor: 'middle' });
  o += `<line x1="460" y1="${y + 60}" x2="568" y2="${y + 60}" stroke="${C.ink}" stroke-width="4" marker-end="url(#ah)"/>`;
  o += t(520, y + 36, 'light energy', { size: 16, anchor: 'middle', fill: C.olive, weight: 700 });
  o += t(520, y + 92, 'needed', { size: 16, anchor: 'middle', fill: C.olive });
  o += t(500, 306, 'Four factors that affect the rate', { size: 22, weight: 700, anchor: 'middle' });
  const f = [
    ['Light intensity', 'Provides the energy'],
    ['CO₂ concentration', 'A reactant'],
    ['Temperature', 'Enzyme-controlled: rises to an optimum, then falls sharply as enzymes denature'],
    ['Amount of chlorophyll', 'Absorbs light; reduced by disease or magnesium deficiency'],
  ];
  const fw = 225, g = 20;
  const hs = f.map(([a, b]) => card(0, 0, fw, { head: a, body: b, size: 16 }).h);
  const fh = Math.max(...hs);
  f.forEach(([a, b], i) => { o += card(30 + i * (fw + g), 330, fw, { head: a, body: b, size: 16, h: fh }).svg; });
  return svg(W, 330 + fh + 30, 'Photosynthesis', o, 'The equation and the four factors that affect its rate');
}
export const figures = [{
  name: '01-equation-and-factors', after: '## The reaction: what each part means', svg: build(),
  alt: 'The photosynthesis equation as four boxes: carbon dioxide (CO2) plus water (H2O) on the left, an arrow labelled light energy needed, then glucose (C6H12O6) plus oxygen (O2) on the right. Below are four cards for the factors that affect the rate: light intensity provides the energy; carbon dioxide concentration is a reactant; temperature is enzyme-controlled and rises to an optimum then falls sharply as enzymes denature; the amount of chlorophyll absorbs light and is reduced by disease or magnesium deficiency.',
  caption: 'Carbon dioxide and water make glucose and oxygen using light energy; four factors affect the rate.',
}];
