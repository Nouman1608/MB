// Edexcel IGCSE Business 4BS1, Market research: primary and secondary methods, and the two kinds of data (4.1.2, 4.1.3).
import { C, svg, t, card, text, pill, body, down } from '../edexcel-igcse-business-helpers.mjs';

export const slug = 'edexcel-igcse-business-4bs1-market-research';

function tree() {
  const o = [];
  o.push(pill(300, 118, 300, 46, 'Market research', { color: 'blue', size: 20 }));
  o.push(down(225, 168, 200, C.tealDark, 'ahT'), down(675, 168, 200, C.olive, 'ahO'));
  o.push(card(30, 200, 410, 300, 'Primary research', [
    ['Collected first-hand for the', { size: 16 }], ['business’s own purpose', { size: 16 }], '',
    ['Survey', { weight: 700 }], ['Questionnaire', { weight: 700 }], ['Focus group', { weight: 700 }], ['Observation', { weight: 700 }], ['Test marketing', { weight: 700 }],
  ], { color: 'teal', size: 18, lh: 29 }));
  o.push(card(460, 200, 410, 300, 'Secondary research', [
    ['Information that already exists,', { size: 16 }], ['collected for another purpose', { size: 16 }], '',
    ['Internet', { weight: 700 }], ['Market reports', { weight: 700 }], ['Government reports', { weight: 700 }],
  ], { color: 'sand', size: 18, lh: 29 }));
  o.push(card(30, 525, 410, 100, 'Quantitative data', ['Numerical: can be counted or measured'], { color: 'white', size: 17, lh: 26 }));
  o.push(card(460, 525, 410, 100, 'Qualitative data', ['Descriptive: opinions, feelings, reasons'], { color: 'white', size: 17, lh: 26 }));
  return svg(900, 655, 'Market research methods and data', body(o));
}

export const figures = [
  { name: '01-research-methods', after: '## Secondary research in more depth', svg: tree(),
    alt: 'Tree diagram of market research. Primary research, collected first-hand for the business’s own purpose: survey, questionnaire, focus group, observation, test marketing. Secondary research, information that already exists and was collected for another purpose: internet, market reports, government reports. Below, quantitative data is numerical and can be counted or measured; qualitative data is descriptive, about opinions, feelings and reasons.',
    caption: 'Primary and secondary research methods in 4.1.2, and the two kinds of data in 4.1.3.' },
];
