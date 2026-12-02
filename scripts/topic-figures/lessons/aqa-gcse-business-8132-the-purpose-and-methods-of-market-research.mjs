import { C, mk, finish, table } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-the-purpose-and-methods-of-market-research';
export const figures = [];
const add = mk(figures);

// 01 Six named methods
{
  const cols = [{ w: 170, head: 'Method' }, { w: 190, head: 'Primary or secondary' }, { w: 480, head: 'Usually gives' }];
  const rows = [
    ['Questionnaire', 'Primary', 'Quantitative (closed questions) or qualitative (open questions)'],
    ['Survey', 'Primary', 'Mainly quantitative'],
    ['Interview', 'Primary', 'Qualitative'],
    ['Focus group', 'Primary', 'Qualitative'],
    ['Internet research', 'Secondary', 'Either'],
    ['Printed press', 'Secondary', 'Either'],
  ];
  const fills = rows.map((r) => [C.panel, r[1] === 'Primary' ? C.tealLight : C.cream, C.panel]);
  const t = table(30, 100, cols, rows, { size: 17, fills });
  const ty = 100 + t.h + 28;
  add('01-research-methods',
    finish('The six market research methods', t.svg, ty, 'Market share = business sales ÷ total market sales × 100.', 'Primary research is collected first-hand; secondary research already exists, collected by others.'),
    'A table of six research methods. Questionnaire, survey, interview and focus group are primary research; internet research and printed press are secondary. Questionnaires give quantitative or qualitative data, surveys mainly quantitative, interviews and focus groups qualitative, and internet research and printed press either.',
    'The six named market research methods, whether each is primary or secondary, and the type of data it usually gives.',
    '## Methods');
}
