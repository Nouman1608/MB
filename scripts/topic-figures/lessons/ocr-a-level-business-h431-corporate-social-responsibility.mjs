// Figures for OCR A Level Business H431, Corporate social responsibility: the four layers.
import { C, t, rect, fin } from './_ocr-bus-w4-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-corporate-social-responsibility';

function layers() {
  const o = [];
  const rowH = 78, gap = 10, pad = 14, y0 = 108;
  const groups = [
    { head: 'Not required: this is CSR', sub: 'Voluntary, beyond the law', fill: C.cream, edge: C.olive, rows: [
      ['Discretionary', 'Volunteering days, local sponsorship'],
      ['Ethical', 'Pay suppliers on time; refuse exploitative suppliers']] },
    { head: 'Required', sub: 'Not CSR', fill: C.tealLight, edge: C.tealDark, rows: [
      ['Legal', 'Meet health and safety law'],
      ['Economic', 'Make a profit, pay staff (to survive)']] },
  ];
  let y = y0;
  groups.forEach((g, gi) => {
    const gh = g.rows.length * rowH + (g.rows.length - 1) * gap + 2 * pad;
    o.push(rect(40, y, 820, gh, g.fill, g.edge, 3, 14));
    g.rows.forEach((r, i) => {
      const ry = y + pad + i * (rowH + gap);
      o.push(rect(60, ry, 540, rowH, '#ffffff', g.edge, 2.5, 10));
      o.push(t(80, ry + 32, r[0], { size: 21, weight: 700, fill: g.edge }));
      o.push(t(80, ry + 60, 'Example: ' + r[1], { size: 16 }));
    });
    o.push(t(730, y + gh / 2 - 4, g.head.split(': ')[0] + (g.head.includes(':') ? ':' : ''), { size: 19, weight: 700, anchor: 'middle', fill: g.edge }));
    o.push(t(730, y + gh / 2 + 22, g.head.includes(':') ? g.head.split(': ')[1] : g.sub, { size: 19, weight: 700, anchor: 'middle', fill: g.edge }));
    if (g.head.includes(':')) o.push(t(730, y + gh / 2 + 50, g.sub, { size: 16, anchor: 'middle' }));
    y += gh + 16;
  });
  return fin('The four layers of responsibility', o, y + 4, [
    'A teaching model, not named in the specification.',
    'Only the ethical and discretionary layers are CSR in the strict sense.',
    'Obeying a minimum wage law is not CSR; paying above it by choice is.',
  ]);
}

export const figures = [
  { name: '01-layers', after: '## Layers of responsibility', svg: layers(),
    alt: 'Four layers of responsibility stacked from top to bottom. Discretionary, for example volunteering days and local sponsorship, and ethical, for example paying suppliers on time or refusing exploitative suppliers, are not required and are CSR. Legal, for example meeting health and safety law, and economic, making a profit and paying staff to survive, are required and are not CSR.',
    caption: 'The four layers of responsibility: only the top two, ethical and discretionary, are CSR.' },
];
