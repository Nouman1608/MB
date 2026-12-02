// Figures for AQA A-level Business 7132, 3.3.1 Mission, corporate and functional objectives, strategy (the cascade).
import { C, svg, t, rect, arrow, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-mission-corporate-functional-objectives-strategy';

function cascade() {
  const o = [];
  const rows = [
    ['Mission', 'Why we exist: purpose and values; rarely measurable', C.cream, C.olive],
    ['Corporate objectives', 'What we want overall: measurable targets, usually 3 to 10 years', C.tealLight, C.tealDark],
    ['Strategy', 'How, over years: a plan committing major resources', '#dfe9f6', C.blue],
    ['Functional objectives', 'What each department must achieve: finance, marketing, operations, HR', '#f3d9c8', C.rust],
    ['Tactics', 'What we do this month: short-term, flexible actions', '#ffffff', C.panelEdge],
  ];
  rows.forEach(([a, b, fill, edge], i) => {
    const y = 100 + i * 90;
    o.push(rect(60, y, 780, 64, fill, edge, 3, 12));
    o.push(t(80, y + 28, a, { size: 20, weight: 700, fill: i === 4 ? C.ink : edge }));
    o.push(t(80, y + 52, b, { size: 16 }));
    if (i < 4) o.push(arrow(450, y + 66, 450, y + 88, { w: 3 }));
  });
  return fin('From mission to tactics', o, 100 + 5 * 90 + 10, [
    'Each level must be consistent with the one above and with its neighbours.',
    'Mission is not a measurable target; a corporate objective is.',
  ]);
}

export const figures = [
  { name: '01-mission-to-tactics', after: '## The cascade from mission to tactics', svg: cascade(),
    alt: 'The cascade from mission to tactics: mission (why we exist), corporate objectives (what we want overall), strategy (how, over years), functional objectives (what each department must achieve) and tactics (what we do this month).',
    caption: 'The cascade from mission to tactics.' },
];
