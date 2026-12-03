// Figure for Edexcel IGCSE Accounting 4AC1, Irrecoverable debts (2.6): the notes' three-year provision pattern at a 5% rate.
import { C, svg } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { card, ft } from '../edexcel-igcse-accounting-helpers.mjs';

export const slug = 'edexcel-igcse-accounting-4ac1-irrecoverable-debts';
const W = 900;

function fig() {
  const o = [];
  const yrs = [
    ['Year 1 (first provision)', '16,000', 800, '800', 'Increase 800', 'Profit reduced by 800', true],
    ['Year 2', '19,000', 950, '950', 'Increase 150', 'Profit reduced by 150', true],
    ['Year 3', '17,400', 870, '870', 'Decrease 80', 'Profit increased by 80', false],
  ];
  const base = 410, sc = 150 / 950;
  yrs.forEach(([head, rec, prov, provT, chg, eff, up], i) => {
    const x = 40 + i * 282;
    o.push(card(x, 100, 262, 410, head, up ? C.cream : C.tealLight, up ? C.olive : C.tealDark, { size: 18 }));
    o.push(ft(x + 20, 170, 'Receivables after write-offs', 230, { size: 14, fill: C.muted }));
    o.push(ft(x + 20, 198, rec, 0, { size: 22, weight: 700 }));
    o.push(ft(x + 20, 228, 'Provision at 5%', 0, { size: 14, fill: C.muted }));
    const h = prov * sc;
    o.push(rect(x + 91, base - h, 80, h, '#ffffff', C.ink, 2.5, 4));
    o.push(ft(x + 131, base - h - 10, provT, 0, { size: 18, weight: 700, anchor: 'middle' }));
    o.push(`<line x1="${x + 30}" y1="${base}" x2="${x + 232}" y2="${base}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(ft(x + 131, 448, chg, 230, { size: 19, weight: 700, anchor: 'middle', fill: up ? C.rust : C.tealDark }));
    o.push(ft(x + 131, 476, eff, 230, { size: 15, anchor: 'middle' }));
  });
  o.push(ft(40, 542, 'Write-offs in each year reduce profit separately, in full.', 820, { size: 16, fill: C.muted }));
  return svg(W, 566, 'Provision for irrecoverable debts over three years', o.join('\n'));
}

export const figures = [
  { name: '01-three-year-pattern', after: '## Worked example: Westbury Tools over three years', svg: fig(),
    alt: 'Three cards showing the provision at 5 percent of receivables after write-offs. Year 1, first provision: receivables 16,000, provision 800, an increase of 800 that reduces profit by 800. Year 2: receivables 19,000, provision 950, an increase of 150 that reduces profit by 150. Year 3: receivables 17,400, provision 870, a decrease of 80 that increases profit by 80. Write-offs in each year reduce profit separately, in full.',
    caption: 'Only the change in the provision reaches the income statement each year.' },
];
