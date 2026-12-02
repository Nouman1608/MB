// OCR AS Economics H060, International trade: why countries trade, and the flows of exports and imports (no numbers).
import { C, svg, t, card, arrow, rect } from '../_ocr-as-economics-helpers.mjs';

export const slug = 'ocr-as-level-economics-h060-international-trade';

function diagram() {
  const o = [];
  // flows
  o.push(rect(20, 120, 230, 120, C.cream, C.olive, 3, 14), t(135, 168, 'Home economy', { size: 24, weight: 700, anchor: 'middle' }), t(135, 200, 'GDP', { size: 18, anchor: 'middle', fill: C.muted }));
  o.push(rect(650, 120, 230, 120, C.tealLight, C.tealDark, 3, 14), t(765, 168, 'Rest of the world', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(arrow(262, 150, 638, 150, { color: C.olive, marker: 'ahO', w: 5 }));
  o.push(t(450, 138, 'Exports: goods and services sold abroad', { size: 16, weight: 700, fill: C.olive, anchor: 'middle' }));
  o.push(t(450, 176, 'an injection', { size: 15, fill: C.olive, anchor: 'middle' }));
  o.push(arrow(638, 210, 262, 210, { color: C.rust, marker: 'ahR', w: 5 }));
  o.push(t(450, 200, 'Imports: goods and services bought from abroad', { size: 15, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(450, 238, 'a withdrawal', { size: 15, fill: C.rust, anchor: 'middle' }));
  o.push(rect(160, 262, 580, 46, '#ffffff', C.panelEdge, 2.5, 12));
  o.push(t(450, 292, 'Trade openness = (exports + imports) ÷ GDP × 100', { size: 19, weight: 700, anchor: 'middle' }));
  // reasons
  o.push(t(20, 346, 'Why countries trade', { size: 22, weight: 700 }));
  const reasons = [
    ['1', 'Different natural resources, climate and factor endowments.'],
    ['2', 'Specialisation raises total output.'],
    ['3', 'Economies of scale from larger markets.'],
    ['4', 'Wider choice and better quality for consumers.'],
    ['5', 'Competition and the spread of technology.'],
  ];
  const cw = 166, y = 362;
  const cs = reasons.map(([n, b], i) => card(20 + i * (cw + 8), y, cw, { title: n, body: [b], fill: i % 2 ? C.tealLight : C.cream, edge: i % 2 ? C.tealDark : C.olive, tsize: 22, bsize: 15 }));
  const h = Math.max(...cs.map((c) => c.h));
  reasons.forEach(([n, b], i) => o.push(card(20 + i * (cw + 8), y, cw, { title: n, body: [b], fill: i % 2 ? C.tealLight : C.cream, edge: i % 2 ? C.tealDark : C.olive, tsize: 22, bsize: 15, h }).svg));
  return svg(900, Math.ceil(y + h + 24), 'International trade: flows and reasons', o.join('\n'));
}

export const figures = [{
  name: '01-trade-flows-and-reasons',
  after: '## 2. Why countries trade',
  svg: diagram(),
  alt: 'Diagram of the home economy and the rest of the world. Exports (goods and services sold abroad, an injection) flow out and imports (goods and services bought from abroad, a withdrawal) flow in. Trade openness is exports plus imports divided by GDP times 100. Five cards give reasons why countries trade: different resources, specialisation, economies of scale, wider choice and quality, and competition and technology spread.',
  caption: 'Exports are an injection and imports a withdrawal; countries trade for five main reasons.',
}];
