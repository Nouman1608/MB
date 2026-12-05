// Figures for OCR A Level Business H431, Customers and consumers: B2C and B2B compared; Calder Fixings and Nimbus.
import { C, t, fin, table, pill, same, fmt } from './_ocr-bus-w4-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-customers-and-consumers';

function compare() {
  const hd = pill(450, 132, 800, 44, 'Customer: buys the product. Consumer: uses it. A business customer buys to operate or to resell.', { size: 16, fill: C.cream, edge: C.olive });
  const tb = table(30, 172, [{ w: 150, bold: true }, { w: 345 }, { w: 345 }], [
    ['Feature', 'B2C', 'B2B'],
    ['Buyers', 'Many', 'Often few'],
    ['Order size', 'Small', 'Large, repeated'],
    ['Decision', 'Quick, emotional, image', 'Slower, rational, several people'],
    ['Demand', 'Direct', 'Often derived'],
    ['Relationship', 'Brand loyalty', 'Contracts, account management'],
    ['Price', 'Fixed or promotional', 'Negotiated, volume discounts, credit'],
    ['Methods', 'Advertising, social media, retail, promotions, loyalty schemes', 'Personal selling, trade shows, tendering, technical information'],
  ], { size: 16 });
  return fin('B2C and B2B marketing compared', [hd, tb.svg], 172 + tb.h + 24, [
    'Derived demand: a business buys because its own customers want something.',
    'So B2B suppliers are sensitive to changes in the final market.',
  ]);
}

function worked() {
  same(3 * 48000 + 12000, 156000, 'sales cost'); same(156000 / 24, 6500, 'per account');
  same(30000 * 0.22, 6600, 'contrib'); same(+(6500 / 6600).toFixed(2), 0.98, 'payback'); same(4 * 6600, 26400, '4y');
  same(9600 * 0.03, 288, 'orders'); same(24 * 0.4, 9.6, 'unit contrib'); same(+(288 * 9.6).toFixed(2), 2764.8, 'tot contrib');
  same(+(12000 / 288).toFixed(2), 41.67, 'cpo'); same(12000 / 9.6, 1250, 'be');
  const cols = [{ w: 320, bold: true }, { w: 280 }, { w: 200, align: 'end', bold: true }];
  const a = table(50, 112, cols, [
    ['B2B: Calder Fixings', 'Working', 'Result'],
    ['Yearly cost of selling', '3 × £48,000 + £12,000', '£156,000'],
    ['Cost per new account', '£156,000 ÷ 24', '£6,500'],
    ['Contribution per account a year', '£30,000 × 22%', '£6,600'],
    ['Payback', '£6,500 ÷ £6,600', '0.98 years'],
    ['Four years of contribution', '4 × £6,600', '£26,400'],
  ], { size: 16, pad: 7 });
  const y2 = 112 + a.h + 22;
  const b = table(50, y2, cols, [
    ['B2C: Nimbus', 'Working', 'Result'],
    ['Orders', '9,600 visits × 3%', '288'],
    ['Contribution per order', '£24 × 40%', '£9.60'],
    ['Total contribution', '288 × £9.60', '£2,764.80'],
    ['Cost per order', '£12,000 ÷ 288', '£41.67'],
    ['Orders to break even', '£12,000 ÷ £9.60', '1,250'],
  ], { size: 16, pad: 7 });
  const y = y2 + b.h + 24;
  return fin('The economics of winning a customer', [a.svg, b.svg], y, [
    'A £12,000 Nimbus campaign loses money on first sales alone.',
    'A Calder account pays back its cost of winning in about a year.',
    'Judge B2C campaigns by lifetime value, not the first order.',
  ]);
}

export const figures = [
  { name: '01-b2c-b2b', after: '## B2B and B2C compared', svg: compare(),
    alt: 'Table comparing B2C and B2B marketing. B2C: many buyers, small orders, quick emotional decisions based on image, direct demand, brand loyalty, fixed or promotional prices, and methods such as advertising, social media, retail, promotions and loyalty schemes. B2B: often few buyers, large repeated orders, slower rational decisions involving several people, often derived demand, contracts and account management, negotiated prices with volume discounts and credit, and methods such as personal selling, trade shows, tendering and technical information.',
    caption: 'B2C and B2B marketing compared, with the difference between a customer and a consumer.' },
  { name: '02-win-economics', after: '## Worked example 2: the economics of a B2C sale', svg: worked(),
    alt: 'Two tables. Calder Fixings (B2B): yearly selling cost 156,000 pounds, cost per new account 6,500 pounds, contribution per account 6,600 pounds a year, payback 0.98 years, four years of contribution 26,400 pounds. Nimbus (B2C): 288 orders, contribution 9.60 pounds per order, total contribution 2,764.80 pounds against a 12,000 pound campaign, cost per order 41.67 pounds, break-even at 1,250 orders.',
    caption: 'Calder Fixings and Nimbus: the cost of winning a B2B account and a B2C order against what each earns.' },
];
