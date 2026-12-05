import { fig, C, T, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-software-tools';
export const figures = [fig({
  name: '01-six-checks', after: '### The six checks in the syllabus',
  title: 'The six validation checks',
  alt: 'A table of six validation checks and what each tests. Range: a value is between limits. Character: only allowed characters appear. Length: the number of characters is exact, minimum or maximum. Type: data is the correct data type. Format: data follows a pattern. Presence: the field is not empty. A note says validation shows data is reasonable, not correct.',
  caption: 'Six validation checks and what each tests. Validation shows data is reasonable, not correct.',
}, () => {
  const t = tableBody([190, 670], ['Check', 'Tests that...'], [
    ['Range', 'a value is between limits'],
    ['Character', 'only allowed characters appear'],
    ['Length', 'the number of characters is exact, minimum or maximum'],
    ['Type', 'data is the correct data type'],
    ['Format', 'data follows a pattern'],
    ['Presence', 'the field is not empty'],
  ], { size: 20 });
  const y = t.h + 34;
  return { svg: t.svg + T(450, y, 'Validation shows data is reasonable, not correct.', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }), h: y + 8 };
})];
