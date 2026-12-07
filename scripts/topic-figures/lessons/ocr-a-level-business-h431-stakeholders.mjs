// Figure for OCR A Level Business H431, Stakeholders: power and interest grid (Mendelow's matrix).
import { matrix2, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-stakeholders';

function grid() {
  const cell = (title, body) => ({ title, body: [body], tone: 'teal', size: 17, tsize: 22 });
  const m = matrix2(96, ['Low interest', 'High interest'], ['High power', 'Low power'], [
    [cell('Keep satisfied', 'High power, low interest'), cell('Manage closely', 'High power, high interest')],
    [cell('Monitor', 'Low power, low interest'), cell('Keep informed', 'Low power, high interest')],
  ], { ch: 130, cw: 340, labelW: 120, x0: 40 });
  const y = 96 + m.h + 24;
  return fin("Power and interest grid (Mendelow's matrix)", [m.svg], y, [
    "Power: a group's ability to affect what the business does.",
    'Interest: how much a group cares about a particular decision.',
    'Power and interest change with the decision, so a group can move between squares.',
  ]);
}

export const figures = [
  { name: '01-power-interest', after: '## Measuring power: the power and interest grid', svg: grid(),
    alt: 'Power and interest grid. High power and low interest: keep satisfied. High power and high interest: manage closely. Low power and low interest: monitor. Low power and high interest: keep informed.',
    caption: 'The power and interest grid: how to treat each stakeholder group.' },
];
