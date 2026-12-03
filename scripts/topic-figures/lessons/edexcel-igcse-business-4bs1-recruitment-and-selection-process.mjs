// Edexcel IGCSE Business 4BS1, Recruitment and selection process: the steps in order (2.2).
import { C, svg, t, card, text, pill, body } from '../edexcel-igcse-business-helpers.mjs';
import { rect, line } from '../shapes.mjs';
import { arrow } from '../style.mjs';

export const slug = 'edexcel-igcse-business-4bs1-recruitment-and-selection-process';

function steps() {
  const o = [];
  const s = [
    ['1', ['Identify', 'the vacancy']],
    ['2', ['Decide the type', 'of employment']],
    ['3', ['Job description', 'and person', 'specification']],
    ['4', ['Internal or external', 'recruitment, then', 'advertisement']],
    ['5', ['Receive', 'applications']],
    ['6', ['Shortlist']],
    ['7', ['Interview', 'and any tests']],
    ['8', ['Appoint']],
  ];
  s.forEach(([n, l], i) => {
    const row = Math.floor(i / 4), col = i % 4;
    const x = 30 + col * 215, y = 135 + row * 190;
    o.push(rect(x, y, 195, 130, i < 4 ? '#dce9e7' : '#f2e7b8', i < 4 ? C.tealDark : C.olive, 3, 12));
    o.push(t(x + 18, y + 32, n, { size: 22, weight: 700, fill: C.blue }));
    l.forEach((line, j) => o.push(t(x + 98, y + 78 - (l.length - 1) * 12 + j * 24, line, { size: 16, weight: 700, anchor: 'middle' })));
    if (col < 3) o.push(arrow(x + 197, y + 65, x + 213, y + 65, { color: C.ink, w: 3 }));
  });
  o.push(line(772, 267, 772, 300, C.ink, 3), line(772, 300, 127, 300, C.ink, 3), arrow(127, 300, 127, 333, { color: C.ink, w: 3 }));
  o.push(text(30, 530, ['Recruitment means attracting applicants; selection means choosing between them.', 'Equal opportunities law applies at every step.'], { size: 17, fill: C.muted, lh: 27 }));
  return svg(900, 580, 'The recruitment and selection process', body(o));
}

export const figures = [
  { name: '01-process-steps', after: '## 1. The process in order', svg: steps(),
    alt: 'Eight numbered steps in two rows: 1 identify the vacancy; 2 decide the type of employment; 3 job description and person specification; 4 internal or external recruitment, then advertisement; 5 receive applications; 6 shortlist; 7 interview and any tests; 8 appoint. Recruitment means attracting applicants; selection means choosing between them. Equal opportunities law applies at every step.',
    caption: 'The recruitment and selection process in order; equal opportunities law applies at every step.' },
];
