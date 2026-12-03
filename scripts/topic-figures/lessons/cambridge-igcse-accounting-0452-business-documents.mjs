// Figure for Cambridge IGCSE Accounting 0452, 2.2 Business documents: who sends what, and the discount example (from the revision notes).
import { Fig, grid, hflow } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-business-documents';

function fig() {
  const f = new Fig('Who sends which document');
  f.add(grid(20, f.y, [{ w: 250, bold: true }, { w: 610 }], [
    ['Direction', 'Documents'],
    ['Seller to buyer', 'Invoice, credit note, statement of account, receipt'],
    ['Buyer to seller', 'Debit note, payment (cheque or transfer)'],
    ['Kept by the business itself', 'Cheque counterfoil, paying-in slip counterfoil'],
    ['Bank to business', 'Bank statement'],
  ], { size: 17 }), 22);
  f.add(hflow(20, f.y, 860, [
    { head: 'List price 900', text: 'Trade discount 20% = 180' },
    { head: 'Invoice 720', text: 'The sales journal shows 720. Trade discount is never recorded.', fill: C.cream, edge: C.olive },
    { head: 'Prompt payment 684', text: 'Cash discount 5% = 36 for payment within 7 days.' },
  ], { size: 16 }), 14);
  return f.out(10);
}

export const figures = [
  { name: '01-who-sends-what', after: '## 3. How each document is used as a source', svg: fig(),
    alt: 'Table of who sends what. Seller to buyer: invoice, credit note, statement of account and receipt. Buyer to seller: debit note and payment by cheque or transfer. Kept by the business itself: cheque counterfoil and paying-in slip counterfoil. Bank to business: bank statement. Below, a discount example: list price 900 less trade discount of 20 percent (180) gives an invoice of 720, which is what the sales journal shows; a cash discount of 5 percent (36) for payment within 7 days makes a prompt payment of 684.',
    caption: 'Which party sends which document, and how trade and cash discounts change the amounts.' },
];
