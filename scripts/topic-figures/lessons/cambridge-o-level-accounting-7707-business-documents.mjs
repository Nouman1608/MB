// Figure for Cambridge O Level Accounting 7707, Business documents: the eight documents of one credit sale in order, with where each is recorded.
import { fig, table } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-business-documents';

export const figures = [
  { name: '01-document-flow', after: '## One transaction cycle, eight documents',
    svg: fig('Eight documents in one credit sale', [
      table({ cols: [50, 190, 180, 400], size: 16, boldFirst: false, aligns: ['middle'], rows: [
        ['', 'Document', 'From → to', 'Where it is used'],
        ['1', { t: 'Invoice', bold: true }, 'Seller → buyer', 'Seller’s sales journal; buyer’s purchases journal'],
        ['2', { t: 'Debit note', bold: true }, 'Buyer → seller', 'Request for credit if goods are faulty'],
        ['3', { t: 'Credit note', bold: true }, 'Seller → buyer', 'Seller’s sales returns journal; buyer’s purchases returns journal'],
        ['4', { t: 'Statement of account', bold: true }, 'Seller → buyer', 'Month end: buyer checks it against its purchases ledger'],
        ['5', { t: 'Cheque counterfoil', bold: true }, 'Kept by the buyer', 'Source for the buyer’s cash book payment'],
        ['6', { t: 'Receipt', bold: true }, 'Seller → buyer', 'Proof of payment for the buyer'],
        ['7', { t: 'Paying-in slip', bold: true }, 'Seller → bank', 'Seller’s cash book receipt'],
        ['8', { t: 'Bank statement', bold: true }, 'Bank → each business', 'Confirms the money moved and shows any charges'],
      ] }),
    ]),
    alt: 'Table of the eight documents in one credit sale, in order. 1 Invoice, seller to buyer: recorded in the seller’s sales journal and the buyer’s purchases journal. 2 Debit note, buyer to seller: a request for credit if goods are faulty. 3 Credit note, seller to buyer: seller’s sales returns journal and buyer’s purchases returns journal. 4 Statement of account, seller to buyer: at the month end the buyer checks it against its purchases ledger. 5 Cheque counterfoil, kept by the buyer: source for the buyer’s cash book payment. 6 Receipt, seller to buyer: proof of payment. 7 Paying-in slip, seller to bank: the seller’s cash book receipt. 8 Bank statement, bank to each business: confirms the money moved and shows any charges.',
    caption: 'The eight business documents in the order they appear in one credit sale, and where each is recorded.' },
];
