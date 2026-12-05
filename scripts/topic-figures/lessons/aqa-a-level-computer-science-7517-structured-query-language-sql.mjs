// The join query across Member, Loan and Book (revision notes 4.10.4). Table columns and the query are copied from the notes.
import { C, svg, t, panel, W, dbTable } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-structured-query-language-sql';
export const keys = ['INNER JOIN Loan ON Member.MemberID = Loan.MemberID', 'Book.ISBN'];
const MONO = "'DejaVu Sans Mono', 'Courier New', monospace";
const mono = (x, y, s, size = 18, wt = 400) => `<text x="${x}" y="${y}" font-family="${MONO}" font-size="${size}" font-weight="${wt}" fill="${C.ink}">${s}</text>`;
const member = dbTable(30, 128, 230, 'Member', [{ n: 'MemberID', pk: 1 }, { n: 'MemberName' }, { n: 'Year' }]);
const loan = dbTable(335, 128, 230, 'Loan', [{ n: 'LoanID', pk: 1 }, { n: 'MemberID', fk: 1 }, { n: 'ISBN', fk: 1 }, { n: 'DateOut' }, { n: 'DateBack' }]);
const book = dbTable(640, 128, 230, 'Book', [{ n: 'ISBN', pk: 1 }, { n: 'Title' }, { n: 'Genre' }, { n: 'CopiesOwned' }]);
let b = member.svg + loan.svg + book.svg;
const ar = (d) => `<path d="${d}" fill="none" stroke="${C.rust}" stroke-width="3" marker-end="url(#ahR)"/>`;
b += ar('M335 217 H298 V183 H264') + ar('M565 251 H602 V183 H636');
b += panel(30, 360, 840, 200);
b += t(56, 394, 'One INNER JOIN ... ON per foreign key link', { size: 19, weight: 700 });
const q = [
  ['SELECT Member.MemberName, Book.Title', 0],
  ['FROM Member', 0],
  ['INNER JOIN Loan ON Member.MemberID = Loan.MemberID', 0],
  ['INNER JOIN Book ON Loan.ISBN = Book.ISBN', 0],
  ['WHERE Loan.DateBack IS NULL', 0],
];
q.forEach(([s], i) => { b += mono(60, 430 + i * 28, s); });
export const figures = [{
  name: '01-join-three-tables',
  after: '## Retrieving from several tables: joins',
  svg: svg(W, 590, 'Joining three tables with foreign keys', b),
  alt: 'Three tables: Member (MemberID, MemberName, Year), Loan (LoanID, MemberID, ISBN, DateOut, DateBack) and Book (ISBN, Title, Genre, CopiesOwned). Arrows join Loan.MemberID to Member.MemberID and Loan.ISBN to Book.ISBN. The query SELECT Member.MemberName, Book.Title FROM Member INNER JOIN Loan ON Member.MemberID = Loan.MemberID INNER JOIN Book ON Loan.ISBN = Book.ISBN WHERE Loan.DateBack IS NULL uses one INNER JOIN per link.',
  caption: 'A query across Member, Loan and Book: one INNER JOIN ... ON for each foreign key link.',
}];
