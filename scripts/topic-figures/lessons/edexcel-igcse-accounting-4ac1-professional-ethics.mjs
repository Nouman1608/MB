// Figure for Edexcel IGCSE Accounting 4AC1, Professional ethics (1.4): the notes' trigger-and-response table and the four-step apply answer.
import { C, svg, arrow } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { table, ft, wrap } from '../edexcel-igcse-accounting-helpers.mjs';

export const slug = 'edexcel-igcse-accounting-4ac1-professional-ethics';
const W = 900;

function fig() {
  const o = [];
  const raw = [
    ['Integrity', 'Asked to invent, hide, backdate or alter an entry', 'Refuse; record the true figure; explain why'],
    ['Objectivity', 'Gift, family link, bonus based on profit, pressure from a manager', 'Disclose the interest; refuse the gift; let someone independent decide'],
    ['Competence and due care', 'Unfamiliar task, deadline pressure, skipped checks', 'Admit the gap; seek training, help or more time; check the work'],
    ['Confidentiality', 'Friend, relative or rival asks for work information', 'Do not disclose; only with permission or where the law requires'],
    ['Professional behaviour', 'Online comments about clients, exaggerated qualifications, breaking rules', 'Act lawfully and courteously; do not discredit the profession'],
  ];
  const rows = [['Principle', 'Typical trigger', 'Expected response'], ...raw.map(([a, b, c]) => [wrap(a, 16), wrap(b, 36), wrap(c, 36)])];
  const tb = table(40, 100, [{ w: 170 }, { w: 320 }, { w: 330 }], rows, { size: 15, rowH: 76, headH: 44, boldFirstCol: true });
  // header row is 64 tall too; acceptable
  o.push(tb.svg);
  const y = 100 + tb.height + 30;
  o.push(ft(40, y, 'Every “apply” answer has four steps', 820, { size: 18, weight: 700 }));
  ['Fact', 'Principle', 'Why', 'Action'].forEach((s, i) => {
    const x = 40 + i * 214;
    o.push(rect(x, y + 16, 166, 54, i % 2 ? C.tealLight : C.cream, C.ink, 2.5, 12));
    o.push(ft(x + 83, y + 51, `${i + 1}  ${s}`, 150, { size: 19, weight: 700, anchor: 'middle' }));
    if (i < 3) o.push(arrow(x + 170, y + 43, x + 208, y + 43, { w: 3 }));
  });
  return svg(W, y + 100, 'Professional ethics: trigger and response', o.join('\n'));
}

export const figures = [
  { name: '01-trigger-and-response', after: '## The five principles in working detail', svg: fig(),
    alt: 'Table of the five principles. Integrity: asked to invent, hide, backdate or alter an entry; refuse, record the true figure, explain why. Objectivity: a gift, family link, bonus based on profit or pressure from a manager; disclose the interest, refuse the gift, let someone independent decide. Competence and due care: unfamiliar task, deadline pressure, skipped checks; admit the gap, seek training, help or more time, check the work. Confidentiality: a friend, relative or rival asks for work information; do not disclose except with permission or where the law requires. Professional behaviour: online comments about clients, exaggerated qualifications, breaking rules; act lawfully and courteously. Every apply answer has four steps: fact, principle, why, action.',
    caption: 'Pick the principle the facts point to, then give the response and the four-step answer.' },
];
