import { fig, C, T, table, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-create-a-presentation-t19';
export const figures = [fig({
  name: '01-outline-levels', after: '## How the text file is structured',
  title: 'How a text file becomes slides',
  alt: 'A table of three levels. A line with no tab in a .txt file, or Heading 1 in a .rtf or word-processed file, becomes a new slide with that line as its title. One tab or Heading 2 becomes a first-level bullet. Two tabs or Heading 3 becomes a second-level bullet. The number of slides equals the number of top-level lines.',
  caption: 'Top-level lines become slide titles; indented lines become bullets. Slides = top-level lines.',
}, () => {
  const tb = table(20, TOP, [250, 330, 280], ['In a .txt file', 'In a .rtf or word-processed file', 'On the slide'], [
    ['No tab at start of line', 'Heading 1 (or outline level 1)', 'New slide; line is the title'],
    ['One tab', 'Heading 2 (or outline level 2)', 'First-level bullet'],
    ['Two tabs', 'Heading 3 (or outline level 3)', 'Second-level bullet'],
  ], { size: 18 });
  const y = TOP + tb.h + 36;
  return { svg: tb.svg + T(450, y, 'Number of slides = number of top-level lines', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }), h: y + 8 };
})];
