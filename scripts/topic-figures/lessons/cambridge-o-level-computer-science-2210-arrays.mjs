import { C, svg, panel, tx, rect, pill, textPanel, elbow } from './_o-level-cs-2210-helpers.mjs';

export const slug = 'cambridge-o-level-computer-science-2210-arrays';
export const figures = [];

{
  let b = '';
  const x0 = 120, y0 = 180, cw = 110, ch = 64;
  b += tx(x0 + 2 * cw, 138, 'Second index: Column', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
  for (let c = 1; c <= 4; c++) b += tx(x0 + (c - 0.5) * cw, 168, String(c), { size: 20, weight: 700, anchor: 'middle' });
  b += tx(x0 - 30, 168, 'Row', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
  for (let r = 1; r <= 3; r++) {
    b += tx(x0 - 30, y0 + (r - 0.5) * ch + 7, String(r), { size: 20, weight: 700, anchor: 'middle' });
    for (let c = 1; c <= 4; c++) {
      const x = x0 + (c - 1) * cw, y = y0 + (r - 1) * ch, n = (r - 1) * 4 + c;
      b += rect(x, y, cw, ch, { fill: r % 2 ? C.tealLight : '#ffffff', edge: C.tealDark, rx: 4, sw: 2 });
      b += tx(x + cw / 2, y + 40, `Sales[${r}, ${c}]`, { size: 16, anchor: 'middle', weight: 600 });
      b += tx(x + 8, y + 18, String(n), { size: 14, fill: C.rust, weight: 700 });
    }
  }
  b += tx(x0 + 2 * cw, y0 + 3 * ch + 32, 'ARRAY[1:3, 1:4]: the first range is the rows, the second is the columns', { size: 16, anchor: 'middle', fill: C.muted });
  b += tx(x0, y0 + 3 * ch + 62, 'Small red numbers show the order in which the nested loops visit the elements.', { size: 16, fill: C.rust });
  const p = textPanel(600, 150, 270, [
    ['Outer loop: Row', { weight: 700 }], 'FOR Row ← 1 TO 3',
    ['Inner loop: Column', { weight: 700 }], 'FOR Column ← 1 TO 4',
    'The inner loop completes for every pass of the outer loop.',
    ['3 × 4 = 12 passes', { weight: 700, fill: C.rust }],
  ]);
  b += p.svg;
  figures.push({
    name: '01-2d-array-nested-loops',
    svg: svg(900, 460, 'A 2D array and nested loops', b),
    alt: 'A table with 3 rows and 4 columns whose cells are labelled Sales[row, column] and numbered 1 to 12 in the order the nested loops visit them: row 1 columns 1 to 4 first, then row 2, then row 3. The outer loop is Row from 1 to 3 and the inner loop is Column from 1 to 4, so the body runs 3 × 4 = 12 times.',
    caption: 'In a 2D array the outer loop steps through the rows and the inner loop through the columns: 3 × 4 = 12 passes.',
    after: '## Part 4: two-dimensional arrays',
  });
}
