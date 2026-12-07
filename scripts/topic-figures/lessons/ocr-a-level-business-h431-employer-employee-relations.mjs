// Figures for OCR A Level Business H431, Employer-employee relations: Corrin Metals strike cost; Larchmoor Cafes pay floor.
import { C, t, fin, table, pill, same } from './_ocr-bus-w4-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-employer-employee-relations';

function strike() {
  const lost = 3 * 120 * 450, wages = 200 * 110 * 3;
  same(lost, 162000, 'lost'); same(wages, 66000, 'wages'); same(lost - wages, 96000, 'net');
  const hd = pill(450, 132, 800, 44, 'Corrin Metals: a 3-day strike by 200 staff', { size: 18, fill: C.cream, edge: C.olive });
  const tb = table(60, 172, [{ w: 270, bold: true }, { w: 340 }, { w: 170, align: 'end', bold: true }], [
    ['Item', 'Working', 'Amount'],
    ['Lost contribution', '3 days × 120 units × £450', '£162,000'],
    ['Wages not paid', '200 staff × £110 × 3 days', '£66,000'],
    ['Net cost to the business', '£162,000 − £66,000', '£96,000'],
  ], { size: 18 });
  return fin('The cost of poor relations: a strike', [hd, tb.svg], 172 + tb.h + 24, [
    'The business saves the wages it does not pay, so the net cost is £96,000.',
    'Harder-to-measure costs, such as a customer who switches supplier, are not counted.',
    'The workforce loses £66,000 in pay.',
  ]);
}

function payFloor() {
  const before = 15 * 30 * 52 * 11.4, perPerson = 0.6 * 30 * 52, total = perPerson * 15;
  same(+before.toFixed(2), 266760, 'bill'); same(+perPerson.toFixed(2), 936, 'pp'); same(+total.toFixed(2), 14040, 'total');
  same(+(total / before * 100).toFixed(1), 5.3, 'share');
  const hd = pill(450, 132, 800, 44, 'Larchmoor Cafés: 15 staff, 30 hours a week, minimum wage up from £11.40 to £12.00', { size: 16, fill: C.cream, edge: C.olive });
  const tb = table(60, 172, [{ w: 270, bold: true }, { w: 340 }, { w: 170, align: 'end', bold: true }], [
    ['Item', 'Working', 'Amount'],
    ['Rise per hour', '£12.00 − £11.40', '£0.60'],
    ['Extra cost per person a year', '£0.60 × 30 hours × 52 weeks', '£936'],
    ['Extra cost in total', '15 × £936', '£14,040'],
    ['Wage bill before the rise', '15 × 30 × 52 × £11.40', '£266,760'],
    ['Extra cost as a share of the wage bill', '£14,040 ÷ £266,760', '5.3%'],
  ], { size: 18 });
  return fin('The impact of a pay floor', [hd, tb.svg], 172 + tb.h + 24, [
    'The rise adds 5.3% to the wage bill.',
    'The impact is larger where wages are a high share of costs.',
  ]);
}

export const figures = [
  { name: '01-strike-cost', after: '### Worked example 1: the cost of poor relations', svg: strike(),
    alt: 'Table of the cost of a 3-day strike at Corrin Metals. Lost contribution is 3 days times 120 units times 450 pounds, 162,000 pounds. Wages not paid are 200 staff times 110 pounds times 3 days, 66,000 pounds. Net cost to the business is 162,000 minus 66,000, 96,000 pounds.',
    caption: 'Corrin Metals: the net cost of a 3-day strike is lost contribution less the wages not paid.' },
  { name: '02-pay-floor', after: '### Worked example 3: the impact of a pay floor', svg: payFloor(),
    alt: 'Table of the effect of a minimum wage rise from 11.40 to 12.00 pounds an hour on Larchmoor Cafés. The rise is 0.60 pounds an hour, 936 pounds per person a year for 15 staff working 30 hours a week, 14,040 pounds in total, which is 5.3 percent of the 266,760 pound wage bill.',
    caption: 'Larchmoor Cafés: the cost of a minimum wage rise as a share of the wage bill.' },
];
