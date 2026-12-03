// Figure for Cambridge O Level Accounting 7707, The purpose of accounting: book-keeping compared with accounting.
import { C } from '../style.mjs';
import { fig, table, note } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-the-purpose-of-accounting';

export const figures = [
  { name: '01-bookkeeping-or-accounting', after: '## 1. Book-keeping and accounting',
    svg: fig('Book-keeping and accounting', [
      table({ cols: [170, 325, 325], size: 16, rows: [
        ['', 'Book-keeping', 'Accounting'],
        ['What it is', 'Detailed, day-to-day recording of financial transactions', 'Using the records to prepare, analyse, interpret and communicate financial information'],
        ['Typical tasks', 'Entering documents in books of prime entry; posting to ledgers; balancing accounts', 'Preparing financial statements; comparing results; calculating ratios; advising on decisions'],
        ['Nature', 'Routine and mechanical', 'Analytical and judgement-based'],
        ['Output', 'Accurate, complete records', 'Statements and information users can act on'],
      ] }),
      note({ lines: [{ t: 'Test: if a task records what happened, it is book-keeping; if it summarises, explains or uses it, it is accounting.', bold: true, fill: C.tealDark }, 'One person may do both: the difference is the activity, not the job title.'], size: 16 }),
    ]),
    alt: 'Book-keeping compared with accounting. Book-keeping is the detailed day-to-day recording of financial transactions: entering documents in books of prime entry, posting to ledgers and balancing accounts; it is routine and produces accurate, complete records. Accounting uses the records to prepare, analyse, interpret and communicate financial information: preparing financial statements, comparing results, calculating ratios and advising on decisions; it is analytical and produces statements users can act on. Test: if a task records what happened it is book-keeping; if it summarises, explains or uses it, it is accounting. The difference is the activity, not the job title.',
    caption: 'Book-keeping compared with accounting, and the test for telling a task apart.' },
];
