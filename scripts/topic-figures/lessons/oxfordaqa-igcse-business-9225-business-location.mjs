import { C, svg, tx, rect, takeaway, takeH, mk } from '../oxfordaqa-igcse-business-helpers.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-business-location';
export const figures = [];
const add = mk(figures);

// 01 Site cost comparison
{
  const S = 0.05, X0 = 120;
  const sites = [['Site A', [3500, 9000, 1200], 13700, 150], ['Site B', [2000, 7500, 3000], 12500, 290]];
  const cols = [C.tealLight, C.teal, C.sand];
  const names = ['Rent', 'Wages', 'Transport'];
  let b = '';
  names.forEach((n, i) => { const x = 120 + i * 190; b += rect(x, 100, 22, 22, cols[i], C.ink, 4, 2) + tx(x + 32, 118, n, { size: 17 }); });
  sites.forEach(([lab, vals, total, y]) => {
    b += tx(30, y + 38, lab, { size: 20, weight: 700 });
    let x = X0;
    vals.forEach((v, i) => {
      const w = v * S;
      b += rect(x, y, w, 56, cols[i], C.ink, 0, 2) + tx(x + w / 2, y + 34, '$' + v.toLocaleString('en-US'), { size: 15, weight: 700, anchor: 'middle' });
      x += w;
    });
    b += tx(X0, y + 94, `Total = $${total.toLocaleString('en-US')} a month`, { size: 20, weight: 700 });
  });
  const ty = 420, tk = 'Compare the total cost of each site, not the rent alone.';
  b += takeaway(ty, 'Site B is cheaper by $1,200 a month, or $14,400 a year.', tk);
  add('01-site-cost-comparison',
    svg(900, ty + takeH(tk) + 30, 'Comparing the total cost of two sites', b),
    'Two stacked bars of monthly costs. Site A: rent $3,500, wages $9,000 and transport $1,200, total $13,700. Site B: rent $2,000, wages $7,500 and transport $3,000, total $12,500. Site B is cheaper by $1,200 a month, or $14,400 a year.',
    'Add up rent, wages and transport for each site: the cheaper rent does not always give the cheaper site.',
    '## The six factors in the specification');
}
