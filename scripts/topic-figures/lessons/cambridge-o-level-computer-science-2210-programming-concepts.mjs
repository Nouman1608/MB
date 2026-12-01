import { C, svg, tx, pill, dline, elbow, panel, diamond } from './_o-level-cs-2210-helpers.mjs';

export const slug = 'cambridge-o-level-computer-science-2210-programming-concepts';
export const figures = [];

{
  let b = '';
  const px = [22, 312, 602], pw = 276, py = 105, ph = 425;
  const heads = [['FOR', 'FOR i ← 1 TO 10 ... NEXT i'], ['WHILE', 'WHILE <condition> DO ... ENDWHILE'], ['REPEAT', 'REPEAT ... UNTIL <condition>']];
  heads.forEach(([h1, h2], i) => {
    b += panel(px[i], py, pw, ph, '#ffffff', C.panelEdge);
    b += tx(px[i] + pw / 2, py + 34, h1, { size: 24, weight: 700, anchor: 'middle', fill: C.tealDark });
    b += tx(px[i] + pw / 2, py + 60, h2, { size: 14, anchor: 'middle', fill: C.muted });
  });
  const foot = (i, lines) => lines.forEach((l, j) => { b += tx(px[i] + pw / 2, 455 + j * 24, l, { size: 17, anchor: 'middle', weight: j === 0 ? 700 : 400 }); });
  // FOR
  b += pill(60, 180, 200, 50, ['FOR i ← 1 TO 10'], { fill: C.cream, edge: C.olive, size: 17 });
  b += pill(60, 270, 200, 50, ['body'], { fill: C.tealLight, edge: C.tealDark, size: 17 });
  b += pill(60, 360, 200, 50, ['NEXT i'], { fill: C.cream, edge: C.olive, size: 17 });
  b += dline(160, 230, 160, 268, { w: 3 });
  b += dline(160, 320, 160, 358, { w: 3 });
  b += elbow([[260, 385], [282, 385], [282, 205], [262, 205]], { w: 3 });
  foot(0, ['Known number of repeats', 'STEP is optional']);
  // WHILE
  b += diamond(450, 235, 170, 96, ['condition', 'TRUE?']);
  b += pill(350, 330, 200, 50, ['body'], { fill: C.tealLight, edge: C.tealDark, size: 17 });
  b += dline(450, 283, 450, 328, { w: 3 });
  b += tx(462, 312, 'TRUE', { size: 15, weight: 700, fill: C.tealDark });
  b += elbow([[350, 355], [328, 355], [328, 235], [363, 235]], { w: 3 });
  b += dline(535, 235, 576, 235, { w: 3, color: C.rust, marker: 'ahR' });
  b += tx(555, 218, 'FALSE', { size: 14, weight: 700, fill: C.rust, anchor: 'middle' });
  b += tx(555, 266, 'exit', { size: 15, anchor: 'middle' });
  foot(1, ['Tests first', 'May run zero times']);
  // REPEAT
  b += pill(640, 185, 200, 50, ['body'], { fill: C.tealLight, edge: C.tealDark, size: 17 });
  b += dline(740, 235, 740, 262, { w: 3 });
  b += diamond(740, 310, 190, 96, ['condition', 'TRUE?']);
  b += elbow([[645, 310], [622, 310], [622, 210], [636, 210]], { w: 3, color: C.rust, marker: 'ahR' });
  b += tx(626, 340, 'FALSE:', { size: 14, weight: 700, fill: C.rust });
  b += tx(626, 357, 'repeat', { size: 14, weight: 700, fill: C.rust });
  b += dline(740, 358, 740, 398, { w: 3 });
  b += tx(752, 384, 'TRUE', { size: 15, weight: 700, fill: C.tealDark });
  b += tx(740, 420, 'exit', { size: 15, anchor: 'middle' });
  foot(2, ['Tests last', 'Runs at least once', 'Stops when the condition is TRUE']);
  figures.push({
    name: '01-three-loops',
    svg: svg(900, 560, 'FOR, WHILE and REPEAT loops', b),
    alt: 'Three loop diagrams. FOR repeats the body a known number of times, here FOR i from 1 to 10. WHILE tests the condition first, so it may run zero times. REPEAT runs the body first and tests the condition last, so it runs at least once and stops when the condition is TRUE.',
    caption: 'FOR has a known number of repeats; WHILE tests first; REPEAT tests last and stops when the condition is TRUE.',
    after: '## Part 6: iteration',
  });
}
