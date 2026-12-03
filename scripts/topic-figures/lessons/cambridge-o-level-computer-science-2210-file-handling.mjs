import { C, svg, tx, pill, dline, panel, textPanel } from './_o-level-cs-2210-helpers.mjs';

export const slug = 'cambridge-o-level-computer-science-2210-file-handling';
export const figures = [];

{
  let b = '';
  const w = 190, gap = 26, x0 = 32, y = 120, h = 110;
  const xs = [0, 1, 2, 3].map((i) => x0 + i * (w + gap));
  b += pill(xs[0], y, w, h, ['1  DECLARE', 'the variables'], { fill: C.cream, edge: C.olive, size: 18 });
  b += pill(xs[1], y, w, h, ['2  OPENFILE', 'name FOR mode'], { fill: C.tealLight, edge: C.tealDark, size: 18 });
  b += pill(xs[2], y, w, h, ['3  READFILE or', 'WRITEFILE', '(often in a loop)'], { fill: C.teal, edge: C.tealDark, size: 18 });
  b += pill(xs[3], y, w, h, ['4  CLOSEFILE', 'name'], { fill: '#f3d9c8', edge: C.rust, size: 18 });
  for (let i = 0; i < 3; i++) b += dline(xs[i] + w, y + h / 2, xs[i + 1], y + h / 2);
  // modes
  b += panel(32, 265, 400, 150, '#ffffff', C.tealDark);
  b += tx(232, 297, 'READ mode', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += pill(52, 318, 100, 50, ['File'], { fill: C.tealLight, edge: C.tealDark, size: 17 });
  b += dline(154, 343, 252, 343, { marker: 'ahT', color: C.tealDark });
  b += pill(254, 318, 160, 50, ['Variable'], { fill: C.cream, edge: C.olive, size: 17 });
  b += tx(232, 395, 'The file must already exist.', { size: 16, anchor: 'middle' });
  b += panel(468, 265, 400, 150, '#ffffff', C.rust);
  b += tx(668, 297, 'WRITE mode', { size: 20, weight: 700, anchor: 'middle', fill: C.rust });
  b += pill(488, 318, 160, 50, ['Variable'], { fill: C.cream, edge: C.olive, size: 17 });
  b += dline(650, 343, 748, 343, { marker: 'ahR', color: C.rust });
  b += pill(750, 318, 100, 50, ['File'], { fill: '#f3d9c8', edge: C.rust, size: 17 });
  b += tx(668, 395, 'A new file is created and old data is lost.', { size: 16, anchor: 'middle' });
  b += tx(450, 450, 'One mode at a time for each file. To change mode, close the file and open it again.', { size: 17, anchor: 'middle', weight: 600 });
  figures.push({
    name: '01-file-handling-steps',
    svg: svg(900, 480, 'The steps of using a file', b),
    alt: 'Four steps in order: declare the variables, OPENFILE with a name and a mode, READFILE or WRITEFILE often in a loop, then CLOSEFILE. In READ mode data goes from the file into a variable and the file must already exist. In WRITE mode data goes from a variable into the file, a new file is created and old data is lost.',
    caption: 'Open a file with a mode, read or write, then close it. READ needs an existing file; WRITE replaces old data.',
    after: '## Part 2: the four file operations',
  });
}
