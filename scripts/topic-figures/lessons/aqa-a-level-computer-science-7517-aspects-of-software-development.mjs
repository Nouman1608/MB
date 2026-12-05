// The five stages of software development (revision notes 4.13.1).
import { C, svg, t, ctext, arr, X, W, wrap } from '../aqa-a-cs-helpers.mjs';
export const slug = 'aqa-a-level-computer-science-7517-aspects-of-software-development';
export const keys = ['Analysis', 'Design', 'Implementation', 'Testing', 'Evaluation'];
const st = [
  ['Analysis', ['Define the problem', 'Establish requirements with the intended users', 'Create a data model']],
  ['Design', ['Plan data structures', 'Design algorithms', 'Modular structure with documented interfaces', 'Design the user interface']],
  ['Implementation', ['Turn models and algorithms into data structures and code', 'Write, debug and test', 'Critical path first']],
  ['Testing', ['Normal, boundary and erroneous data', 'Acceptance testing with the intended users']],
  ['Evaluation', ['Judge the solution against criteria for evaluating a computer system']],
];
const bw = 148, gap = 26, x0 = 28, y0 = 130, bh = 290;
let b = '';
st.forEach(([h, pts], i) => {
  const x = x0 + i * (bw + gap);
  b += `<rect x="${x}" y="${y0}" width="${bw}" height="${bh}" rx="10" fill="${i % 2 ? '#ffffff' : C.tealLight}" stroke="${C.ink}" stroke-width="2.5"/>`;
  b += `<rect x="${x}" y="${y0}" width="${bw}" height="42" rx="10" fill="${C.tealDark}"/>`;
  b += t(x + bw / 2, y0 + 28, h, { size: 17, weight: 700, fill: '#ffffff', anchor: 'middle' });
  let y = y0 + 70;
  pts.forEach((p) => { const ls = wrap(p, bw - 28, 15); ls.forEach((l, k) => { b += t(x + (k === 0 ? 12 : 22), y, (k === 0 ? '• ' : '') + X(l), { size: 15 }); y += 20; }); y += 8; });
  if (i < 4) b += arr(x + bw + 1, y0 + 21, x + bw + gap - 1, y0 + 21, { w: 3 });
});
const tx = x0 + 3 * (bw + gap) + bw / 2, dx = x0 + 1 * (bw + gap) + bw / 2;
b += `<path d="M${tx} ${y0 + bh} V${y0 + bh + 40} H${dx} V${y0 + bh + 3}" fill="none" stroke="${C.rust}" stroke-width="3.5" marker-end="url(#ahR)"/>`;
b += ctext((tx + dx) / 2, y0 + bh + 72, 'The stages can loop back: testing may expose a design fault', { size: 18, fill: C.rust, weight: 700 });
export const figures = [{
  name: '01-five-stages',
  after: '## The five stages at a glance',
  svg: svg(W, 520, 'The five stages of software development', b),
  alt: 'Five boxes in a row joined by arrows: Analysis, Design, Implementation, Testing, Evaluation, each with its key points. A return arrow runs from Testing back to Design, labelled that the stages can loop back because testing may expose a design fault.',
  caption: 'The five stages of software development, with the loop back from testing to design.',
}];
