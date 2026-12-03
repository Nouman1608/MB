// Figure for OCR GCSE Economics J205, The role of money and financial markets (1.5). The four jobs of the financial sector; no numbers.
import { C, grid, t } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-the-role-of-money-and-financial-markets';

function fig() {
  const g = grid('The four jobs of the financial sector', [
    { head: 'Job', w: 220 },
    { head: 'What it does', w: 420, fill: C.tealLight, edge: C.tealDark },
    { head: 'Main institution', w: 200, fill: C.cream, edge: C.olive },
  ], [
    ['Payments', 'Accounts, cards and transfers move wages, bills and taxes', 'Banks'],
    ['Linking savers and borrowers', 'Deposits from savers are lent to others', 'Banks and building societies'],
    ['Funding big purchases', 'A mortgage spreads the cost of a home over many years', 'Building societies and banks'],
    ['Sharing risk', 'Premiums from many people pay the claims of the few', 'Insurance companies'],
  ], { size: 17, rowPad: 16 });
  const y = g.bottom + 12;
  const extra = t(450, y + 22, 'A building society is mutual: owned by its members, not by shareholders.', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  return g.svg(extra, 50);
}

export const figures = [{
  name: '01-four-jobs',
  after: '## The financial sector and what it does',
  svg: fig(),
  alt: 'Table of the four jobs of the financial sector: payments, linking savers and borrowers, funding big purchases and sharing risk, each with what it does and the main institution, plus a note that a building society is owned by its members.',
  caption: 'The financial sector handles payments, links savers and borrowers, funds big purchases and shares risk.',
}];
