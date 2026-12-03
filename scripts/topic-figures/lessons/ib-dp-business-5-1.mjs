// Figures for IB DP Business 5.1 Introduction to operations management.
// Content is the lesson's own transformation process and five performance aims; no example numbers.
import { C, t, arrow, fin, box, row } from './_ibdp-business-helpers.mjs';

export const slug = 'ib-dp-business-5-1';

function transformation() {
  const o = [];
  const H = 330;
  const inp = box(50, 110, 340, { title: 'Inputs', body: 'Materials, labour, equipment, energy, information. Two kinds:', tone: 'teal', h: H });
  const proc = box(445, 110, 190, { title: 'Transformation process', body: 'Operations management plans, organizes and controls it.', tone: 'cream', h: H });
  const out = box(690, 110, 160, { title: 'Outputs', body: 'Goods or services delivered to customers', tone: 'blue', h: H });
  o.push(inp.svg, proc.svg, out.svg);
  o.push(arrow(394, 275, 441, 275, { color: C.tealDark, marker: 'ahT' }), arrow(639, 275, 686, 275, { color: C.tealDark, marker: 'ahT' }));
  const a = box(66, 214, 308, { title: 'Transformed inputs', body: 'Changed by the process: raw materials, or customers being served.', tone: 'white', size: 14, tsize: 16 });
  const b = box(66, 214 + a.h + 12, 308, { title: 'Transforming inputs', body: 'Do the changing and are reused: staff, machines, buildings.', tone: 'white', size: 14, tsize: 16 });
  o.push(a.svg, b.svg);
  return fin('The transformation process', o, 110 + H + 28, [
    'Operations turns inputs into outputs; every input is either transformed or transforming.',
    'Value added = price − cost of bought-in inputs; it is not profit.',
  ]);
}

function aims() {
  const o = [];
  const r1 = row(50, 110, [250, 250, 250], [
    { title: 'Quality', body: 'Product right first time.', tone: 'teal' },
    { title: 'Speed', body: 'Fast delivery: a short time from order to delivery.', tone: 'blue' },
    { title: 'Dependability', body: 'Promises are kept.', tone: 'cream' },
  ], 25);
  o.push(r1.svg);
  const y2 = 110 + r1.h + 20;
  const r2 = row(175, y2, [250, 250], [
    { title: 'Flexibility', body: 'Choice and changes are accommodated.', tone: 'rust' },
    { title: 'Cost', body: 'Low price or good value.', tone: 'teal' },
  ], 25);
  o.push(r2.svg);
  const y3 = y2 + r2.h + 20;
  const tr = box(50, y3, 800, { title: 'Aims often conflict: trade-offs', body: ['More flexibility usually raises cost.', 'Faster delivery may need more staff, which raises cost.', 'Operations decides which aims matter most to its target customers and accepts the trade-offs.'], tone: 'white', anchor: 'start', size: 15 });
  o.push(tr.svg);
  return fin('The five performance aims', o, y3 + tr.h + 30, [
    'These five aims are a standard textbook framework, not guide wording.',
    'Services cannot be stored, so staffing must match demand as it happens.',
  ]);
}

export const figures = [
  { name: '01-transformation-process', after: '## The transformation process, applied', svg: transformation(),
    alt: 'Diagram of the transformation process: inputs flow into a transformation process and out as goods or services delivered to customers. Transformed inputs are changed by the process, such as raw materials or customers being served. Transforming inputs do the changing and are reused, such as staff, machines and buildings.',
    caption: 'Inputs are either transformed by the process or do the transforming and are reused.' },
  { name: '02-performance-aims', after: '## Performance aims and their trade-offs', svg: aims(),
    alt: 'The five performance aims of operations: quality, speed, dependability, flexibility and cost. Trade-offs: more flexibility usually raises cost, and faster delivery may need more staff, which raises cost. Operations decides which aims matter most to its target customers.',
    caption: 'Quality, speed, dependability, flexibility and cost, with the trade-offs between them.' },
];
