// Figure for Cambridge IGCSE Accounting 0452, 1.1 The purpose of accounting: book-keeping against accounting, profit and percentage change (from the revision notes).
import { Fig, grid, box } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-the-purpose-of-accounting';

function fig() {
  const f = new Fig('Book-keeping, accounting and profit');
  f.add(grid(20, f.y, [{ w: 190, bold: true }, { w: 335 }, { w: 335 }], [
    ['', 'Book-keeping', 'Accounting'],
    ['Core job', 'Recording transactions', 'Using the records'],
    ['Activities', 'Source documents, books of prime entry, ledger posting, balancing, trial balance', 'Adjustments, financial statements, analysis, interpretation, advice'],
    ['Nature of work', 'Routine, rule-based, detailed', 'Judgement, summary, communication'],
    ['Question it answers', 'What happened?', 'What does it mean and what should be done?'],
    ['Output', 'Up-to-date ledger accounts', 'Statements, comparisons and recommendations'],
  ], { size: 16 }), 20);
  const a = box(20, f.y, 420, 'Profit or loss', ['Profit = revenue earned in a period - expenses incurred in earning it.', 'If expenses exceed revenue, the result is a loss.'], { fill: '#dce9e7', edge: C.tealDark });
  const b = box(460, f.y, 420, 'Percentage change', ['change = new - old', 'percentage change = change ÷ old × 100', ['Rent of 4,000 rising to 4,600: 600 ÷ 4,000 × 100 = 15%', { weight: 700 }]], { fill: C.cream, edge: C.olive, headFill: C.olive });
  f.raw(a.svg + b.svg, Math.max(a.h, b.h), 0);
  return f.out(16);
}

export const figures = [
  { name: '01-bookkeeping-and-profit', after: '## 1. Where book-keeping ends and accounting begins', svg: fig(),
    alt: 'Table comparing book-keeping and accounting. Core job: recording transactions against using the records. Activities: source documents, books of prime entry, ledger posting, balancing and trial balance against adjustments, financial statements, analysis, interpretation and advice. Nature of work: routine, rule-based and detailed against judgement, summary and communication. Question answered: what happened, against what does it mean and what should be done. Output: up-to-date ledger accounts against statements, comparisons and recommendations. Profit equals revenue earned in a period minus expenses incurred in earning it; if expenses exceed revenue the result is a loss. Percentage change is the change divided by the old figure times 100; for example rent rising from 4,000 to 4,600 is a change of 600, which is 15 percent.',
    caption: 'Book-keeping records what happened; accounting uses the records to measure profit and advise.' },
];
