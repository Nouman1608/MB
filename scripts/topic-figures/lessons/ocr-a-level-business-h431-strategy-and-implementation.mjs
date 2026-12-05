// Figure for OCR A Level Business H431, Strategy and implementation: objective -> strategy -> functional strategies -> tactics -> results, with feedback upwards.
import { C, box, arrow, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-strategy-and-implementation';

function cascade() {
  const o = [];
  const X = 50, W = 600, gap = 30;
  const items = [
    { title: 'Corporate objective', body: ['Where the business wants to be (measurable, time-bound)'], tone: 'teal' },
    { title: 'Corporate strategy', body: ['The long-term route to the objective'], tone: 'teal' },
    { title: 'Functional strategies', body: ['Each department\'s part of the route: marketing, operations, HR, finance'], tone: 'teal' },
    { title: 'Tactics', body: ['Short-term actions that deliver the strategy'], tone: 'teal' },
    { title: 'Results', body: ['The outcome of the tactics, compared with the objective'], tone: 'cream' },
  ];
  let y = 100;
  const pos = [];
  items.forEach((it, i) => {
    const b = box(X, y, W, { ...it, h: 78, size: 16, tsize: 20 });
    o.push(b.svg);
    pos.push({ y, h: b.h });
    if (i < items.length - 1) o.push(arrow(X + W / 2, y + b.h + 3, X + W / 2, y + b.h + gap - 3, { color: C.tealDark, marker: 'ahT', w: 3 }));
    y += b.h + gap;
  });
  const first = pos[0], last = pos[pos.length - 1];
  const fx = X + W + 50;
  const yEnd = first.y + first.h / 2, yStart = last.y + last.h / 2;
  o.push(`<path d="M${X + W + 3} ${yStart} H${fx} V${yEnd} H${X + W + 6}" fill="none" stroke="${C.rust}" stroke-width="3.5" marker-end="url(#ahR)"/>`);
  const mid = (yStart + yEnd) / 2;
  ['Results feed', 'back upwards'].forEach((s, i) => o.push(`<text x="${fx + 16}" y="${mid + i * 22}" font-size="17" font-weight="700" fill="${C.rust}">${s}</text>`));
  return fin('From objective to tactics', o, y - gap + 28, [
    'If tactics work but the objective is still missed, suspect the strategy.',
    'Strategy: long term, hard to reverse. Tactic: short term, easy to stop.',
  ]);
}

export const figures = [
  { name: '01-cascade', after: '## The cascade: objectives, strategy, functional strategies, tactics', svg: cascade(),
    alt: 'Flow chart from top to bottom: corporate objective, corporate strategy, functional strategies (marketing, operations, HR, finance), tactics, and results. An arrow on the right leads from results back up to the corporate objective, showing that results feed back upwards.',
    caption: 'The cascade from corporate objective to tactics, with results feeding back upwards.' },
];
