// Figure for OCR GCSE Economics J205, Monetary policy (3.6). The route from Bank Rate to the economy; no numbers.
import { C, flowDown } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-monetary-policy';

const T = { fill: C.tealLight, edge: C.tealDark };
const fig = () => flowDown('From Bank Rate to the economy', [
  { title: 'Bank Rate changes', body: ['Set by the Bank of England; the government sets the inflation target.'], fill: C.cream, edge: C.olive },
  { title: 'Lenders change their rates', body: ['Loan, mortgage and savings rates move.'], ...T },
  { title: 'Households and firms respond', body: ['Borrowing, saving, spending and investment change.'], ...T },
  { title: 'Total demand changes', ...T },
  { title: 'Output, jobs and prices respond', body: ['A rate rise slows growth and eases inflation; a rate cut does the reverse.'], fill: '#f3d9c8', edge: C.rust },
], { w: 700, x: 100, tsize: 20, bsize: 17 });

export const figures = [{
  name: '01-bank-rate-route',
  after: '## From Bank Rate to the high street',
  svg: fig(),
  alt: 'Five-step chain: Bank Rate changes, lenders change their loan, mortgage and savings rates, households and firms change borrowing, saving, spending and investment, total demand changes, and output, jobs and prices respond.',
  caption: 'Monetary policy works step by step from Bank Rate to total demand and then to output, jobs and prices.',
}];
