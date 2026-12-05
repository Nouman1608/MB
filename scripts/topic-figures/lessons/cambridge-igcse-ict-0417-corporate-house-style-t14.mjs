import { fig, C, cardGrid, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-corporate-house-style-t14';
export const figures = [fig({
  name: '01-where-used', after: '## Where a house style is used',
  title: 'Where a house style is applied',
  alt: 'Five groups of items that use a corporate house style. Stationery: letterheads, compliment slips, envelopes, business cards. Business documents: letters, invoices, receipts, order forms, reports, memos. Marketing: leaflets, posters, adverts, newsletters, social media posts. On screen: presentations, websites, emails and email signatures. Identity items: staff badges and printed signs.',
  caption: 'A corporate house style is applied to stationery, business documents, marketing, on-screen material and identity items.',
}, () => {
  const g = cardGrid(TOP + 4, [
    { head: 'Stationery', body: 'Letterheads, compliment slips, envelopes, business cards', fill: C.tealLight, edge: C.tealDark },
    { head: 'Business documents', body: 'Letters, invoices, receipts, order forms, reports, memos', fill: C.cream, edge: C.olive },
    { head: 'Marketing', body: 'Leaflets, posters, adverts, newsletters, social media posts', fill: C.sand, edge: C.olive },
    { head: 'On screen', body: 'Presentations, websites, emails and email signatures', fill: C.panel },
    { head: 'Identity items', body: 'Staff badges and printed signs', fill: C.panel },
  ], 3, { size: 17, minH: 130 });
  return g;
})];
