// Figure for OCR A Level Biology A (H420) Practical skills (1.2.1): the five CPAC competencies.
// Wording follows the lesson's own CPAC table and Practical Endorsement notes.
import { C, svg, t, badge } from '../style.mjs';
import { rect, note } from '../shapes.mjs';
import { para } from './_ocr-bio-helpers.mjs';

export const slug = 'ocr-a-level-biology-h420-practical-skills';
const W = 900;

function cpac() {
  const o = [];
  const rows = [
    ['Follows written procedures', 'Correctly follows instructions to carry out techniques or procedures.', C.tealLight, C.tealDark],
    ['Applies investigative approaches when using instruments and equipment', 'Uses apparatus correctly with minimal prompting; works methodically; controls significant variables; selects suitable measurement strategies.', C.cream, C.olive],
    ['Safely uses a range of equipment and materials', 'Identifies hazards, assesses risks, makes safety adjustments, uses safety equipment.', '#dfe9f6', C.blue],
    ['Makes and records observations', 'Obtains accurate, precise and sufficient data; records it methodically with units and conventions.', '#f3d9c8', C.rust],
    ['Researches, references and reports', 'Uses software to process data and report findings; cites sources of information.', C.tealLight, C.tealDark],
  ];
  o.push(t(100, 116, 'Competency', { size: 17, weight: 700, fill: C.muted }));
  o.push(t(460, 116, 'What it asks of you', { size: 17, weight: 700, fill: C.muted }));
  let y = 130;
  rows.forEach(([name, ev, fill, edge], i) => {
    const h = i === 1 ? 126 : 96;
    o.push(rect(40, y, 820, h, fill, edge, 3, 14));
    o.push(badge(76, y + h / 2, 18, String(i + 1), '#ffffff'));
    para(o, 108, y + 36, name, 36, { size: 18, weight: 700 }, 22);
    para(o, 460, y + 36, ev, 50, { size: 16 }, 21);
    y += h + 12;
  });
  const n = note(40, y + 10, 820, [
    'The Practical Endorsement: at least 12 practical activities (PAG1 to PAG12).',
    ['The teacher assesses you against CPAC; the result is a Pass or not, reported separately.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, y + 10 + n.height + 40, 'The five CPAC competencies', o.join('\n'));
}

export const figures = [
  { name: '01-cpac-competencies', after: '## The five CPAC competencies', svg: cpac(),
    alt: 'Five numbered rows listing the CPAC competencies and what each asks: 1 follows written procedures, 2 applies investigative approaches when using instruments and equipment, 3 safely uses a range of equipment and materials, 4 makes and records observations, and 5 researches, references and reports. A panel states that the Practical Endorsement needs at least 12 practical activities, assessed by the teacher against CPAC as a pass or not.',
    caption: 'The teacher judges the five competencies across at least 12 practical activities.' },
];
