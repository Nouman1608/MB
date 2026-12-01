// Figure for OCR GCSE Economics J205, Production (2.5 and 2.6). The cost, revenue and profit method in order; formulae only, no numbers.
import { C, flowDown } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-production';

const T = { fill: C.tealLight, edge: C.tealDark };
const fig = () => flowDown('Cost, revenue and profit: the method', [
  { title: '1. Variable cost = cost per unit x output', ...T },
  { title: '2. Total cost = fixed cost + variable cost', ...T },
  { title: '3. Average cost = total cost / output', ...T },
  { title: '4. Total revenue = price x quantity sold', fill: C.cream, edge: C.olive },
  { title: '5. Profit = total revenue - total cost', body: ['If the answer is negative, state a loss.'], fill: '#f3d9c8', edge: C.rust },
  { title: 'Check: profit = (AR - AC) x output', fill: '#ffffff', edge: C.panelEdge },
], { w: 640, x: 130, gap: 26, tsize: 20, bsize: 16 });

export const figures = [{
  name: '01-cost-revenue-profit',
  after: '## Cost, revenue, profit and loss',
  svg: fig(),
  alt: 'Step-by-step method: variable cost equals cost per unit times output; total cost equals fixed plus variable cost; average cost equals total cost divided by output; total revenue equals price times quantity; profit equals total revenue minus total cost; check that profit equals average revenue minus average cost, times output.',
  caption: 'Work through cost, revenue and profit in this order, then check with (AR - AC) x output.',
}];
