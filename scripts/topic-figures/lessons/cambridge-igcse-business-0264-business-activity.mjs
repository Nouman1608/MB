// Cambridge IGCSE Business 0264, 1.1 Business activity: added value is not profit (juice bar worked example, same numbers in lesson and notes).
import { C, svg, t, arrow } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'cambridge-igcse-business-0264-business-activity';
function fig() {
  const o = [];
  const row = (y, label, calc, res, fill, edge) => {
    o.push(rect(50, y, 800, 100, fill, edge, 3, 14));
    o.push(t(74, y + 38, label, { size: 21, weight: 700, fill: edge }));
    o.push(t(74, y + 76, calc, { size: 19, fill: C.ink }));
    o.push(t(826, y + 76, res, { size: 26, weight: 700, anchor: 'end' }));
  };
  row(110, 'Added value per smoothie', 'Selling price 4.20 - bought-in inputs 1.55', '2.65', C.tealLight, C.tealDark);
  row(230, 'Total added value', '2.65 x 3,000 smoothies sold', '7,950', C.tealLight, C.tealDark);
  row(350, 'Other costs', 'Wages 3,800 + rent 1,900 + other overheads 600', '6,300', '#f3d9c8', C.rust);
  row(470, 'Profit', 'Total added value 7,950 - other costs 6,300', '1,650', C.cream, C.olive);
  o.push(arrow(450, 212, 450, 228, { w: 3 }));
  o.push(arrow(450, 332, 450, 348, { w: 3 }));
  o.push(arrow(450, 452, 450, 468, { w: 3 }));
  const n = note(50, 600, 800, ['Added value is not profit.', 'Wages, rent and overheads are paid out of added value,', 'so they are not subtracted when calculating it.']);
  o.push(n.svg);
  return svg(900, Math.ceil(600 + n.height + 40), 'From added value to profit', o.join('\n'));
}
export const figures = [
  { name: '01-added-value-to-profit', after: '## Added value in depth', svg: fig(),
    alt: 'Four steps for a juice bar. Added value per smoothie is the selling price of 4.20 minus bought-in inputs of 1.55, which is 2.65. Total added value is 2.65 times 3,000 smoothies, which is 7,950. Other costs are wages 3,800, rent 1,900 and other overheads 600, which is 6,300. Profit is 7,950 minus 6,300, which is 1,650.',
    caption: 'Added value is the price minus bought-in inputs; other costs come out of it to leave profit.' },
];
