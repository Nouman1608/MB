import { C, svg, tx, rect, takeaway, takeH, mk, para, paraN, LH } from '../oxfordaqa-igcse-business-helpers.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-the-purpose-and-methods-of-market-research';
export const figures = [];
const add = mk(figures);

// 01 Source and type of research
{
  const CH = 290;
  const panels = [
    { y: 140, head: 'By source', sub: 'where the information comes from', cards: [
      ['Primary research', 'First-hand, collected for the business’s own purpose', 'Surveys, interviews, focus groups', 'Specific and up to date; costs more'],
      ['Secondary research', 'Uses information that already exists', 'Government statistics, reports, websites, past sales', 'Cheaper; may be old or not fit the need'],
    ] },
    { y: 140 + CH + 66, head: 'By type', sub: 'what kind of information it gives', cards: [
      ['Quantitative', 'Numerical data', 'Questionnaires, sales data', 'Easy to compare, large samples; no explanation'],
      ['Qualitative', 'Opinions, feelings and reasons', 'Interviews, focus groups', 'Depth and reasons; hard to analyse, small samples'],
    ] },
  ];
  let b = '';
  panels.forEach((p) => {
    b += tx(30, p.y - 14, p.head, { size: 22, weight: 700 }) + tx(30 + 20 + p.head.length * 12.5, p.y - 14, p.sub, { size: 16, fill: C.muted });
    p.cards.forEach(([h, what, ex, sw], i) => {
      const x = 30 + i * 430, w = 410, y = p.y;
      b += rect(x, y, w, CH, C.panel, C.panelEdge) + rect(x, y, w, 46, i ? C.cream : C.teal, i ? C.olive : C.tealDark, 12, 2.5) + tx(x + w / 2, y + 32, h, { size: 21, weight: 700, anchor: 'middle' });
      const nw = paraN(what, w - 36, 18, true);
      b += para(x + 18, y + 76, what, w - 36, { size: 18, weight: 700 });
      const y2 = y + 76 + (nw - 1) * LH(18) + 40;
      const ne = paraN(ex, w - 36, 17);
      b += tx(x + 18, y2, 'Examples', { size: 15, weight: 700, fill: C.tealDark }) + para(x + 18, y2 + 24, ex, w - 36, { size: 17 });
      const y3 = y2 + 24 + (ne - 1) * LH(17) + 42;
      b += tx(x + 18, y3, 'Strength and weakness', { size: 15, weight: 700, fill: C.rust }) + para(x + 18, y3 + 24, sw, w - 36, { size: 16, fill: C.muted });
    });
  });
  const ty = 140 + CH + 66 + CH + 24, tk = 'Primary and secondary describe the source; qualitative and quantitative describe the type.';
  b += takeaway(ty, 'Many businesses use both numbers and opinions.', 'Primary/secondary is about the source; qualitative/quantitative is about the type.');
  add('01-source-and-type-of-research',
    svg(900, ty + takeH('Primary/secondary is about the source; qualitative/quantitative is about the type.') + 26, 'Types of market research', b),
    'Two pairs of research types. By source: primary research is first-hand (surveys, interviews, focus groups) and specific but costs more; secondary research uses existing information (government statistics, reports, websites, past sales) and is cheaper but may be old. By type: quantitative research gives numbers (questionnaires, sales data) that are easy to compare; qualitative research gives opinions and reasons (interviews, focus groups) in depth but is harder to analyse.',
    'Primary or secondary describes the source; quantitative or qualitative describes the type of data.',
    '### Quantitative and qualitative research');
}
