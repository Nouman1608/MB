import { C, svg, T, lbox, box, plainline, circ } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-relational-databases';
export const figures = [];

// 01 Author and Book tables joined by the foreign key AuthorID
{
  const author = [[1, 'Okafor', 'Nigeria'], [2, 'Lindqvist', 'Sweden'], [3, 'Tanaka', 'Japan']];
  const book = [['B01', 'River Road', 1, 2015], ['B02', 'Cold Harbour', 2, 2018], ['B03', 'Paper Birds', 3, 2012], ['B04', 'The Long Dry', 1, 2019]];
  const y0 = 180, hh = 44, rh = 44;
  const tint = ['#cfe5e1', '#f1d8c6', '#cfdcee'];
  const aX = 30, aCols = [{ h: 'AuthorID', w: 100, pk: true }, { h: 'AuthorName', w: 130 }, { h: 'Country', w: 110 }];
  const bX = 440, bCols = [{ h: 'BookID', w: 70, pk: true }, { h: 'Title', w: 150 }, { h: 'AuthorID', w: 100, fk: true }, { h: 'Year', w: 70 }];
  const aW = aCols.reduce((a, c) => a + c.w, 0), bW = bCols.reduce((a, c) => a + c.w, 0);
  let b = '';
  const drawTable = (x, name, cols, rows, yShift) => {
    let s = T(x + cols.reduce((a, c) => a + c.w, 0) / 2, y0 + yShift - 18, name, { size: 21, weight: 700, anchor: 'middle' });
    const W = cols.reduce((a, c) => a + c.w, 0);
    s += `<rect x="${x}" y="${y0 + yShift}" width="${W}" height="${hh}" rx="8" fill="${C.ink}"/>`;
    let cx = x;
    cols.forEach((c) => {
      const lbl = c.h;
      s += T(cx + c.w / 2, y0 + yShift + 29, lbl, { size: 16, weight: 700, anchor: 'middle', fill: '#ffffff' });
      cx += c.w;
    });
    rows.forEach((r, i) => {
      const y = y0 + yShift + hh + i * rh;
      s += `<rect x="${x}" y="${y}" width="${W}" height="${rh}" fill="${i % 2 ? C.panel : '#f8faf9'}" stroke="${C.panelEdge}" stroke-width="2"/>`;
      let ccx = x;
      cols.forEach((c, ci) => {
        if (c.fk || (c.pk && c.h === 'AuthorID')) s += `<rect x="${ccx + 3}" y="${y + 3}" width="${c.w - 6}" height="${rh - 6}" rx="6" fill="${tint[(c.fk ? r[ci] : r[ci]) - 1]}"/>`;
        s += T(ccx + c.w / 2, y + rh / 2 + 6, String(r[ci]), { size: 17, anchor: 'middle', weight: c.fk ? 700 : 400 });
        ccx += c.w;
      });
    });
    return s;
  };
  // links behind the tables: Book.AuthorID cell (left edge of the AuthorID column) to the Author row
  const authorRowY = (id) => y0 + hh + (id - 1) * rh + rh / 2;
  const bookRowY = (i) => y0 + hh + i * rh + rh / 2;
  const fkX = bX;
  const palette = [C.tealDark, C.rust, C.blue];
  book.forEach((r, i) => {
    const col = palette[r[2] - 1];
    b += plainline(aX + aW, authorRowY(r[2]), fkX, bookRowY(i), col, 3);
    b += circ(aX + aW, authorRowY(r[2]), 5, col, col) + circ(fkX, bookRowY(i), 5, col, col);
  });
  b += drawTable(aX, 'Author', aCols, author, 0);
  b += drawTable(bX, 'Book', bCols, book, 0);
  // key labels
  b += T(aX + 50, y0 + hh + 3 * rh + 28, 'AuthorID: primary key', { size: 15, weight: 700, anchor: 'start', fill: C.muted });
  b += T(bX, y0 + hh + 4 * rh + 28, 'BookID: primary key.   AuthorID: foreign key', { size: 15, weight: 700, fill: C.muted });
  b += T(450, 112, 'Each AuthorID in Book matches an AuthorID in Author', { size: 17, anchor: 'middle', fill: C.muted });
  b += lbox(30, 450, 840, 134, [
    ['A foreign key is the primary key of another table. It links the two tables.', { weight: 700 }],
    ['River Road and The Long Dry both have AuthorID 1, so they were written by Okafor from Nigeria.', { fill: C.muted }],
    ['The author\'s name and country are stored once, not repeated for every book.', { fill: C.muted }],
  ], { size: 17, lh: 32 });
  figures.push({
    name: '01-author-book-foreign-key',
    svg: svg(900, 614, 'Tables linked by a foreign key', b),
    alt: 'An Author table with AuthorID, AuthorName and Country holds 1 Okafor Nigeria, 2 Lindqvist Sweden and 3 Tanaka Japan. A Book table with BookID, Title, AuthorID and Year holds four of its records: B01 River Road by author 1 in 2015, B02 Cold Harbour by author 2 in 2018, B03 Paper Birds by author 3 in 2012 and B04 The Long Dry by author 1 in 2019. Lines join each Book AuthorID, the foreign key, to the matching primary key in the Author table. AuthorID 1 is used by two books, so the author details are stored once.',
    caption: 'AuthorID in Book is a foreign key: each value matches the primary key of a record in Author.',
    after: '### Foreign keys',
  });
}
