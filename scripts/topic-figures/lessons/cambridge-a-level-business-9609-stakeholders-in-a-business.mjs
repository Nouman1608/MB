import { make, C, svg, box, tx, strip } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-stakeholders-in-a-business');
export const slug = m.slug;
export const figures = m.figures;

{
  const x1 = 190, cw = 335, gap = 10, x2 = x1 + cw + gap, y1 = 140, ch = 130, y2 = y1 + ch + gap;
  let b = tx(x1 + cw / 2, 118, 'Low interest', { size: 19, weight: 700, anchor: 'middle', fill: C.muted });
  b += tx(x2 + cw / 2, 118, 'High interest', { size: 19, weight: 700, anchor: 'middle', fill: C.muted });
  b += tx(150, y1 + ch / 2 + 7, 'High power', { size: 19, weight: 700, anchor: 'end', fill: C.muted });
  b += tx(150, y2 + ch / 2 + 7, 'Low power', { size: 19, weight: 700, anchor: 'end', fill: C.muted });
  const cell = (x, y, label, fill, edge) => box(x, y, cw, ch, fill, edge) + tx(x + cw / 2, y + ch / 2 + 9, label, { size: 26, weight: 700, anchor: 'middle' });
  b += cell(x1, y1, 'Keep satisfied', C.tealLight, C.panelEdge) + cell(x2, y1, 'Manage closely', C.cream, C.olive);
  b += cell(x1, y2, 'Monitor', C.panel, C.panelEdge) + cell(x2, y2, 'Keep informed', C.tealLight, C.panelEdge);
  const s = strip(y2 + ch + 26, 'Re-map for every case', 'Positions change with each decision. Work through the chain: decision, impact on the group, likely reaction, effect back on the business.');
  b += s.s;
  m.add('01-power-interest-grid',
    svg(900, Math.ceil(y2 + ch + 26 + s.h + 28), 'The power–interest grid', b),
    'A two by two grid. High power and low interest: keep satisfied. High power and high interest: manage closely. Low power and low interest: monitor. Low power and high interest: keep informed. Positions change with each decision, so the grid is re-mapped for every case.',
    'Map each stakeholder by power and interest, then choose how to handle the group.',
    '## Mapping stakeholders by power and interest');
}
