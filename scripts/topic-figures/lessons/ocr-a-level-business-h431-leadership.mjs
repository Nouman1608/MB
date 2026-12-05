// Figure for OCR A Level Business H431: leadership (Blake and Mouton's managerial grid).
import { C, svg, t, rect, dot, lines } from './_ocr-bus-12-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-leadership';

function fig() {
  const o = [];
  const X = (v) => 190 + (v - 1) * 65, Y = (v) => 470 - (v - 1) * 40;
  o.push(rect(160, 120, 580, 380, '#ffffff', C.panelEdge, 2.5, 8));
  // 5,5 guide lines are omitted so that no line crosses a label; ticks only.
  [1, 5, 9].forEach((v) => {
    o.push(t(X(v), 526, String(v), { size: 16, weight: 700, anchor: 'middle' }));
    o.push(t(148, Y(v) + 6, String(v), { size: 16, weight: 700, anchor: 'end' }));
  });
  o.push(t(160, 104, 'Concern for people (1 to 9)', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(450, 556, 'Concern for production (1 to 9)', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const pt = (px, py, fill, label, anchor, sub) => {
    o.push(dot(X(px), Y(py), fill, 11));
    const tx = anchor === 'start' ? X(px) + 20 : X(px) - 20;
    o.push(t(tx, Y(py) + 6, label, { size: 17, weight: 700, anchor }));
    if (sub) o.push(t(tx, Y(py) + 28, sub, { size: 15, anchor, fill: C.muted }));
  };
  pt(1, 9, C.teal, 'Country club (1, 9)', 'start');
  pt(9, 9, C.mustard, 'Team management (9, 9)', 'end', 'the aim of the grid');
  pt(5, 5, C.teal, 'Middle of the road (5, 5)', 'start');
  pt(1, 1, C.teal, 'Impoverished (1, 1)', 'start');
  pt(9, 1, C.teal, 'Authority-compliance (9, 1)', 'end');
  o.push(t(450, 586, 'A position is written (concern for production, concern for people).', { size: 15, anchor: 'middle', fill: C.muted }));
  return svg(900, 606, 'Blake and Mouton’s managerial grid', o.join(''));
}

export const figures = [
  { name: '01-grid', after: '### Behavioural theory: Blake and Mouton\'s managerial grid', svg: fig(),
    alt: 'Managerial grid with concern for production on the horizontal axis and concern for people on the vertical axis, each from 1 to 9. Five positions are marked: country club at 1, 9 (top left), team management at 9, 9 (top right, the aim), middle of the road at 5, 5 (centre), impoverished at 1, 1 (bottom left) and authority-compliance at 9, 1 (bottom right).',
    caption: 'Blake and Mouton’s managerial grid: five positions scored on concern for production and for people.' },
];
