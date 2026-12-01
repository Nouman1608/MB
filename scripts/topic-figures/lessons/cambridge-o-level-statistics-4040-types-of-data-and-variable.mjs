// Figures for Cambridge O Level Statistics (4040), Types of data and variable (1.1).
// Items are the lesson's Worked example 1: six variables from a Year 11 questionnaire.
import { C, svg, t, arrow } from '../style.mjs';
import { rect, note } from '../shapes.mjs';
import { tc } from '../o-level-statistics-helpers.mjs';

export const slug = 'cambridge-o-level-statistics-4040-types-of-data-and-variable';
const W = 900;

function chart() {
  const o = [];
  // question boxes
  o.push(rect(200, 100, 500, 70, '#ffffff', C.ink, 3, 12));
  o.push(tc(450, 128, 'Number test: would the mean tell you anything?', { size: 17, weight: 700 }));
  o.push(tc(450, 153, 'no: qualitative     yes: quantitative', { size: 15, fill: C.muted }));
  o.push(arrow(300, 170, 170, 318, { color: C.rust, marker: 'ahR' }));
  o.push(t(212, 236, 'no', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(462, 202, 'yes', { size: 16, weight: 700 }));
  o.push(arrow(450, 170, 450, 218, { color: C.ink }));
  o.push(rect(300, 218, 300, 56, '#ffffff', C.ink, 3, 12));
  o.push(tc(450, 252, 'Counted, or measured?', { size: 17, weight: 700 }));
  o.push(tc(450, 264, '', {}));
  o.push(arrow(380, 274, 450, 318, { color: C.tealDark, marker: 'ahT' }));
  o.push(t(368, 306, 'counted', { size: 15, weight: 700, fill: C.tealDark, anchor: 'end' }));
  o.push(t(660, 296, 'measured', { size: 15, weight: 700, fill: C.blue }));
  o.push(arrow(520, 274, 735, 318, { color: C.blue }));
  const cols = [
    [30, 'Qualitative', C.rust, '#f4e0d4', [['(ii) travel method', 'categories: walk, bus, car, cycle'], ['(iv) house number', 'a label: its mean is meaningless']]],
    [320, 'Quantitative, discrete', C.tealDark, '#dce9e7', [['(i) brothers and sisters', 'a count: 0, 1, 2, ...'], ['(vi) texts sent yesterday', 'a count']]],
    [610, 'Quantitative, continuous', C.blue, '#dbe5f2', [['(iii) journey time', 'measured: any value is possible'], ['(v) mass of school bag', 'a measurement']]],
  ];
  cols.forEach(([x, head, col, fill, items]) => {
    o.push(rect(x, 322, 260, 290, fill, col, 3, 14));
    o.push(tc(x + 130, 356, head, { size: 18, weight: 700, fill: col }));
    items.forEach(([a, b], i) => {
      const y = 386 + i * 108;
      o.push(rect(x + 14, y, 232, 92, '#ffffff', col, 2, 10));
      o.push(tc(x + 130, y + 36, a, { size: 16, weight: 700 }));
      o.push(tc(x + 130, y + 62, b, { size: 14, fill: C.muted }));
    });
  });
  const n = note(30, 640, 840, [
    'Journey time is continuous although answers are recorded in whole minutes:',
    'the rounding happens when recording, not in the variable itself.',
  ], { head: false });
  o.push(n.svg);
  return svg(W, 640 + n.height + 36, 'Classifying six variables from a questionnaire', o.join('\n'));
}

export const figures = [
  { name: '01-classify-variables', after: '## Worked example 1: classifying from a questionnaire', svg: chart(),
    alt: 'A decision chart. First, the number test: would the mean tell you anything? If no, the data are qualitative: travel method and house number. If yes, the data are quantitative, and the next question is whether they are counted or measured. Counted data are discrete: number of brothers and sisters, and texts sent yesterday. Measured data are continuous: journey time and the mass of a school bag.',
    caption: 'Number test, then counted or measured: sorting the six questionnaire variables into qualitative, discrete and continuous.' },
];
