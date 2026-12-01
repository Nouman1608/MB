import { C, svg } from '../style.mjs';
import { tx, rect, varrow } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'oxfordaqa-a-level-business-9625-9725-human-resource-objectives-9725';
export const figures = [];

{
  let b = '';
  const steps = [
    ['Expected leavers', 'current staff × expected labour turnover'],
    ['Staff remaining', 'current staff − expected leavers'],
    ['Recruitment need', 'staff required − staff remaining'],
  ];
  steps.forEach(([n, f], i) => {
    const y = 115 + i * 100;
    b += rect(40, y, 500, 70, { fill: i === 2 ? C.mustard : C.tealLight, edge: C.ink, rx: 12 });
    b += tx(60, y + 30, `${i + 1}. ${n}`, { size: 20, weight: 700 });
    b += tx(60, y + 56, f, { size: 17 });
    if (i < 2) b += varrow(290, y + 72, y + 98);
  });
  b += rect(40, 415, 500, 70, { fill: C.panel, edge: C.tealDark, rx: 12 });
  b += tx(60, 445, 'Skill gap', { size: 20, weight: 700 });
  b += tx(60, 471, 'skilled staff required − (skilled staff now − skilled leavers)', { size: 16 });
  b += rect(580, 115, 290, 370, { fill: C.cream, edge: C.olive, rx: 12 });
  b += tx(725, 152, 'Close the gap by', { size: 21, weight: 700, anchor: 'middle' });
  ['recruiting', 'training internal staff', 'redeploying', 'improving retention', 'redundancies (if overstaffed)'].forEach((s, i) => {
    b += tx(604, 200 + i * 52, '•', { size: 20, weight: 700 });
    b += tx(626, 200 + i * 52, s, { size: 18 });
  });
  figures.push({
    name: '01-workforce-plan',
    svg: svg(900, 520, 'The workforce plan method', b),
    alt: 'Three steps in a column. Step 1, expected leavers equals current staff times expected labour turnover. Step 2, staff remaining equals current staff minus expected leavers. Step 3, recruitment need equals staff required minus staff remaining. A fourth box gives the skill gap as skilled staff required minus skilled staff now less skilled leavers. A side panel lists ways to close the gap: recruiting, training internal staff, redeploying, improving retention, and redundancies if overstaffed.',
    caption: 'The workforce plan method: work out leavers, staff remaining and the recruitment need, then close any gap.',
    after: '## Human resource planning',
  });
}
