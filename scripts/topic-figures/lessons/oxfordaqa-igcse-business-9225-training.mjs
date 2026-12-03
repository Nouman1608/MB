import { C, svg, tx, rect, card, takeaway, takeH, mk, arrow } from '../oxfordaqa-igcse-business-helpers.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-training';
export const figures = [];
const add = mk(figures);

// 01 Cost of training eight staff, and the payback
{
  const S = 0.075, X0 = 190;
  let b = tx(450, 100, 'Training 8 staff: costs and payback', { size: 18, anchor: 'middle', fill: C.muted });
  b += tx(30, 172, 'Off the', { size: 19, weight: 700 }) + tx(30, 196, 'job', { size: 19, weight: 700 });
  b += rect(X0, 140, 4800 * S, 70, C.teal, C.ink, 0, 2.5) + tx(X0 + 2400 * S, 182, '$4,800', { size: 19, weight: 700, anchor: 'middle' });
  b += rect(X0 + 4800 * S, 140, 2880 * S, 70, '#f6e6da', C.rust, 0, 2.5) + tx(X0 + 4800 * S + 1440 * S, 182, '$2,880', { size: 19, weight: 700, anchor: 'middle', fill: C.rust });
  b += tx(X0 + 7680 * S + 14, 182, '$7,680', { size: 21, weight: 700 });
  b += tx(X0, 236, 'Fees 8 x $600 + lost output 3 days x 8 x $120', { size: 16, fill: C.muted });
  b += tx(30, 312, 'On the', { size: 19, weight: 700 }) + tx(30, 336, 'job', { size: 19, weight: 700 });
  b += rect(X0, 280, 6800 * S, 70, C.sand, C.ink, 0, 2.5) + tx(X0 + 3400 * S, 322, '8 x $850', { size: 19, weight: 700, anchor: 'middle' });
  b += tx(X0 + 6800 * S + 14, 322, '$6,800', { size: 21, weight: 700 });
  b += tx(X0, 376, '8 x (5 x $110 + 5 x $60): trainer time and lost output', { size: 16, fill: C.muted });
  // payback
  b += card(30, 410, 395, 106, 'Extra output a year', '10% x $120 x 230 x 8 = $22,080', { top: 40, ts: 19, bs: 19, align: 'middle', bfill: C.ink, edge: C.tealDark, tfill: C.tealDark });
  b += arrow(428, 463, 470, 463, { w: 3.5 });
  b += card(475, 410, 395, 106, 'Payback of off-the-job training', '$7,680 / $22,080 x 12 = 4.2 months', { top: 40, ts: 19, bs: 19, align: 'middle', bfill: C.ink, edge: C.olive, fill: C.cream });
  const ty = 546, tk = 'On-the-job training is not free: trainer time and slow output cost money.';
  b += takeaway(ty, 'Include lost output when you compare the costs of training.', tk);
  add('01-training-costs-and-payback',
    svg(900, ty + takeH(tk) + 26, 'The cost of training and how soon it pays back', b),
    'Training eight staff. Off-the-job training costs fees of $4,800 plus lost output of $2,880, a total of $7,680. On-the-job training costs 8 times $850, a total of $6,800. If training raises output by 10%, the extra output is 10% times $120 times 230 days times 8 staff, which is $22,080 a year, so the off-the-job course pays back in $7,680 divided by $22,080 times 12, about 4.2 months.',
    'Count fees and lost output for both methods, then compare the cost with the extra output gained.',
    '## Comparing on-the-job and off-the-job training');
}
