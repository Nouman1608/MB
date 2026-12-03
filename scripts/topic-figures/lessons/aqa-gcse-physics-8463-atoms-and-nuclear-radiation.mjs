// AQA GCSE Physics 8463, Atoms and nuclear radiation (4.4.2). Penetration of alpha, beta and gamma.
import { svg, panel, t, arrow } from '../style.mjs';
import { C, box } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-atoms-and-nuclear-radiation';

function penetration() {
  const o = [];
  o.push(t(70, 135, 'Source', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(`<circle cx="70" cy="190" r="30" fill="${C.mustard}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<circle cx="70" cy="320" r="30" fill="${C.mustard}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<circle cx="70" cy="450" r="30" fill="${C.mustard}" stroke="${C.ink}" stroke-width="3"/>`);
  const rows = [
    { y: 190, name: 'Alpha (α)', col: C.rust, mk: 'ahR', bx: 360, bw: 24, bf: '#ffffff', bl: 'paper', stop: 'Stopped by paper' },
    { y: 320, name: 'Beta (β)', col: C.blue, mk: 'ah', bx: 520, bw: 30, bf: '#b8c4cb', bl: 'a few mm of aluminium', stop: 'Stopped by a few mm of aluminium' },
    { y: 450, name: 'Gamma (γ)', col: C.tealDark, mk: 'ahT', bx: 640, bw: 60, bf: '#6b7280', bl: 'thick lead or concrete', stop: 'Reduced by thick lead or concrete' },
  ];
  for (const r of rows) {
    o.push(t(110, r.y - 40, r.name, { size: 20, weight: 700, fill: r.col }));
    o.push(arrow(105, r.y, r.bx - 10, r.y, { color: r.col, marker: r.mk, w: 4 }));
    o.push(`<rect x="${r.bx}" y="${r.y - 40}" width="${r.bw}" height="80" fill="${r.bf}" stroke="${C.ink}" stroke-width="3"/>`);
    o.push(t(r.bx + r.bw / 2, r.y + 62, r.bl, { size: 16, anchor: 'middle', fill: C.muted }));
  }
  // gamma passes through
  o.push(arrow(700, 450, 840, 450, { color: C.tealDark, marker: 'ahT', w: 3, dash: '8 6' }));
  o.push(t(770, 428, 'some passes', { size: 15, anchor: 'middle', fill: C.tealDark }));
  o.push(t(870, 140, 'Alpha: strongest ionising; gamma: weakest', { size: 16, anchor: 'end', fill: C.muted }));
  return svg(900, 520, 'Stopping alpha, beta and gamma', o.join('\n'));
}

export const figures = [
  { name: '01-penetration', after: '## The four emissions', svg: penetration(),
    alt: 'Three radiation arrows leave a source. Alpha is stopped by paper, beta passes through paper but is stopped by a few millimetres of aluminium, and gamma passes through aluminium and is only reduced by thick lead or concrete. Alpha is the most strongly ionising and gamma the weakest.',
    caption: 'Penetration: alpha is stopped by paper, beta by a few mm of aluminium, gamma only reduced by thick lead or concrete.' },
];
