// Figure for Edexcel A-level Business YBS11, Business objectives and strategy: Ansoff's Matrix.
// Content is the lesson's own table and bus-company examples.
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-business-ybs11-business-objectives-and-strategy';
const W = 900;

function ansoff() {
  const o = [];
  const cx = [190, 540], cy = [170, 340], cw = 330, ch = 150;
  o.push(t(cx[0] + cw / 2, 130, 'Existing products', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(cx[1] + cw / 2, 130, 'New products', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(170, cy[0] + 70, 'Existing', { size: 20, weight: 700, anchor: 'end' }));
  o.push(t(170, cy[0] + 94, 'markets', { size: 20, weight: 700, anchor: 'end' }));
  o.push(t(170, cy[1] + 70, 'New', { size: 20, weight: 700, anchor: 'end' }));
  o.push(t(170, cy[1] + 94, 'markets', { size: 20, weight: 700, anchor: 'end' }));
  const cells = [
    [0, 0, 'Market penetration', 'Lowest risk', 'Discount fare on existing routes', C.tealLight, C.tealDark],
    [1, 0, 'Product development', 'Medium risk', 'A night bus or an app', C.cream, C.olive],
    [0, 1, 'Market development', 'Medium risk', 'Extending into neighbouring towns', C.cream, C.olive],
    [1, 1, 'Diversification', 'Highest risk', 'A coach-tour holiday business', '#f3d9c8', C.rust],
  ];
  for (const [c, r, name, risk, ex, fill, edge] of cells) {
    const x = cx[c], y = cy[r];
    o.push(rect(x, y, cw, ch, fill, edge, 3.5, 16));
    o.push(t(x + 22, y + 50, name, { size: 24, weight: 700 }));
    o.push(t(x + 22, y + 82, risk, { size: 18, weight: 700, fill: edge }));
    o.push(t(x + 22, y + 118, `e.g. ${ex}`, { size: 16 }));
  }
  const n = note(60, 520, 780, [
    'Risk rises as the business moves into new products and new markets.',
    ['Examples are the regional bus company from the lesson.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 520 + n.height + 40, "Ansoff's Matrix: growth strategies and risk", o.join('\n'));
}

export const figures = [
  { name: '01-ansoff-matrix', after: "## Ansoff's Matrix", svg: ansoff(),
    alt: "Ansoff's Matrix as a two by two grid. Existing products and existing markets: market penetration, lowest risk, for example a discount fare on existing routes. New products in existing markets: product development, medium risk, for example a night bus or an app. Existing products in new markets: market development, medium risk, for example extending into neighbouring towns. New products in new markets: diversification, highest risk, for example a coach-tour holiday business.",
    caption: "Ansoff's Matrix: risk is lowest with existing products and markets, and highest with new products and new markets." },
];
