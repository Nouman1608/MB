import { C, svg } from '../style.mjs';
import { steps, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-input-and-output-devices';

const s = steps(50, 124, 800, [
  ['The drum is given an electric charge'],
  ['A laser alters the charge on the drum to form the image of the page'],
  ['Toner (charged powder) sticks to the charged image areas'],
  ['The toner is transferred to the paper'],
  ['The paper passes through a heated fuser', 'the fuser melts the toner onto the page'],
  ['The drum charge is removed, ready for the next page'],
], { h: 62, gap: 22, size: 20 });

export const figures = [{
  name: '01-laser-printer',
  after: '## Output devices',
  svg: svg(W, 124 + s.height + 34, 'How a laser printer prints a page', s.svg, 'Six steps, in order'),
  alt: 'Six numbered steps for a laser printer. 1: the drum is given an electric charge. 2: a laser alters the charge on the drum to form the image of the page. 3: toner sticks to the charged image areas. 4: the toner is transferred to the paper. 5: the paper passes through a heated fuser, which melts the toner onto the page. 6: the drum charge is removed, ready for the next page.',
  caption: 'The laser printer sequence: charge the drum, form the image with a laser, attract toner, transfer it to paper, fuse it with heat.',
}];
