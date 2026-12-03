import { C, svg, tx, rect, card, takeaway, takeH, mk, arrow, para, paraN } from '../oxfordaqa-igcse-business-helpers.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-recruitment-and-selection-of-employees';
export const figures = [];
const add = mk(figures);

// 01 Nine stages of recruitment and selection
{
  const steps = [
    ['Identify the vacancy', ''],
    ['Prepare the job description and person specification', ''],
    ['Advertise', 'internally, externally or both'],
    ['Receive applications', 'CV, letter or application form'],
    ['Shortlist', 'compare with the person specification'],
    ['Select', 'interview, tests, presentation or work trial'],
    ['Take up references', 'and check qualifications'],
    ['Offer the job', 'and a contract'],
    ['Induction', ''],
  ];
  let b = '';
  const w = 262, h = 140, gx = 27;
  steps.forEach(([head, sub], i) => {
    const r = Math.floor(i / 3), c = i % 3;
    const x = 30 + c * (w + gx), y = 110 + r * (h + 30);
    const edge = r === 0 ? C.olive : r === 1 ? C.tealDark : C.rust;
    b += rect(x, y, w, h, C.panel, edge, 12, 2.5);
    b += `<circle cx="${x + 30}" cy="${y + 32}" r="18" fill="${C.cream}" stroke="${edge}" stroke-width="2.5"/>` + tx(x + 30, y + 39, String(i + 1), { size: 19, weight: 700, anchor: 'middle' });
    const n = paraN(head, w - 76, 18, true);
    b += para(x + 60, y + 30, head, w - 76, { size: 18, weight: 700 });
    if (sub) b += para(x + 20, y + 36 + Math.max(n, 1) * 24 + 14, sub, w - 36, { size: 16, fill: C.muted });
    if (c < 2) b += arrow(x + w + 2, y + h / 2, x + w + gx - 2, y + h / 2, { w: 3 });
  });
  // wrap arrows between rows (down from column 3 -> next row column 1 are implied by numbering)
  const ty = 110 + 3 * 140 + 2 * 30 + 24, tk = 'Recruitment attracts applicants; selection chooses between them.';
  b += takeaway(ty, 'Follow the nine stages in order, left to right, row by row.', tk);
  add('01-nine-stages',
    svg(900, ty + takeH(tk) + 26, 'The recruitment and selection process', b),
    'Nine numbered stages: 1 identify the vacancy; 2 prepare the job description and person specification; 3 advertise internally, externally or both; 4 receive applications (CV, letter or application form); 5 shortlist against the person specification; 6 select by interview, tests, presentation or work trial; 7 take up references and check qualifications; 8 offer the job and a contract; 9 induction.',
    'Recruitment attracts applicants and selection chooses between them, ending with induction.',
    '## The recruitment and selection process');
}
