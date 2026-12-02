import { C, tx, card, mk, finish, arrow, badge } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-recruitment-and-selection-of-employees';
export const figures = [];
const add = mk(figures);

// 01 Stages from vacancy to appointment
{
  let b = '';
  const st = [
    ['Identify the vacancy', ''],
    ['Job analysis', 'What does the job involve?'],
    ['Job description', 'Title, duties, responsibilities, who the post holder reports to'],
    ['Person specification', 'Qualifications, skills, experience and qualities of the ideal person'],
    ['Advertise', 'Internally, externally or both'],
    ['Shortlist', 'Application forms or CVs, against the person specification'],
    ['Select', 'Interviews, skills tests, assessment days, references'],
    ['Offer the job', 'Issue a contract'],
  ];
  const W = 190, G = 26;
  st.forEach(([t, s], i) => {
    const row = Math.floor(i / 4), col = i % 4;
    const x = 30 + col * (W + G), y = 110 + row * 190;
    b += card(x, y, W, 150, t, s, { ts: 17, bs: 14, align: 'middle', top: 0, fill: i === 2 || i === 3 ? C.cream : C.panel, edge: i === 2 || i === 3 ? C.olive : C.panelEdge });
    b += badge(x + 4, y + 4, 15, String(i + 1));
    if (col < 3) b += arrow(x + W + 2, y + 75, x + W + G - 2, y + 75, { w: 3.5 });
  });
  b += `<path d="M ${30 + 3 * (W + G) + W / 2} 262 L ${30 + 3 * (W + G) + W / 2} 280 L ${30 + W / 2} 280 L ${30 + W / 2} 298" fill="none" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`;
  add('01-vacancy-to-appointment',
    finish('From vacancy to appointment', b, 490, 'The job description describes the job.', 'The person specification describes the person.'),
    'Eight stages in order: identify the vacancy, job analysis, job description, person specification, advertise, shortlist, select, and offer the job and issue a contract. The job description and person specification are highlighted.',
    'The eight stages of recruitment and selection in order, with the job description and person specification highlighted.',
    '## From vacancy to appointment');
}
