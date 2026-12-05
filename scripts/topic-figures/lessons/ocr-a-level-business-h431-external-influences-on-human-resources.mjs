// Figures for OCR A Level Business H431, External influences on human resources: Carrow Warehousing and Brannock Packing.
import { C, t, fin, table, pill, same } from './_ocr-bus-w4-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-external-influences-on-human-resources';

function carrow() {
  same(30 * 900, 27000, 'rec0'); same(30 * 1800, 54000, 'rec1');
  const prem = 0.8 * 37.5 * 52; same(prem, 1560, 'prem'); same(30 * prem, 46800, 'prem30');
  same(54000 - 27000 + 46800, 73800, 'extra');
  const hd = pill(450, 132, 800, 44, 'Carrow Warehousing hires 30 pickers a year. Unemployment falls.', { size: 17, fill: C.cream, edge: C.olive });
  const tb = table(60, 172, [{ w: 320, bold: true }, { w: 290 }, { w: 170, align: 'end', bold: true }], [
    ['Item', 'Working', 'Amount'],
    ['Recruitment cost, high unemployment', '30 × £900', '£27,000'],
    ['Recruitment cost, low unemployment', '30 × £1,800', '£54,000'],
    ['Wage premium (£0.80 an hour)', '30 × £1,560', '£46,800'],
    ['Extra cost a year', '(£54,000 − £27,000) + £46,800', '£73,800'],
  ], { size: 17 });
  return fin('Low unemployment and recruitment cost', [hd, tb.svg], 172 + tb.h + 24, [
    'Cost per hire doubles from £900 to £1,800.',
    'The effect lasts as long as unemployment stays low.',
  ]);
}

function brannock() {
  same(20 * 24000 * 1.15, 552000, 'l0'); same((8 * 24000 + 4 * 34000) * 1.15, 377200, 'l1');
  same(552000 - 377200, 174800, 'save'); same(174800 - 60000, 114800, 'net');
  same(+(600000 / 114800).toFixed(1), 5.2, 'pb'); same(20 - (8 + 4), 8, 'posts');
  const hd = pill(450, 132, 800, 44, 'Brannock Packing: a robot packing cell costing £600,000', { size: 18, fill: C.cream, edge: C.olive });
  const tb = table(60, 172, [{ w: 300, bold: true }, { w: 280 }, { w: 200, align: 'end', bold: true }], [
    ['Item', 'Working', 'Amount'],
    ['Labour cost', 'before the robot cell', '£552,000'],
    ['Labour cost', 'with the robot cell', '£377,200'],
    ['Labour saving', '£552,000 − £377,200', '£174,800'],
    ['Saving after running costs', '£174,800 − £60,000', '£114,800'],
    ['Simple payback', '£600,000 ÷ £114,800', 'about 5.2 years'],
  ], { size: 17 });
  return fin('Automation and the workforce', [hd, tb.svg], 172 + tb.h + 24, [
    'The saving is real, but a net 8 posts are lost.',
    'Plan redundancy or redeployment, retraining and consultation with staff.',
  ]);
}

export const figures = [
  { name: '01-recruit-cost', after: '### Worked example 1: low unemployment and recruitment cost', svg: carrow(),
    alt: 'Table of the extra cost to Carrow Warehousing when unemployment falls. Recruitment of 30 pickers costs 27,000 pounds at 900 pounds each and 54,000 pounds at 1,800 pounds each. A wage premium of 0.80 pounds an hour costs 1,560 pounds a person, 46,800 pounds for 30. The extra cost a year is 27,000 plus 46,800, 73,800 pounds.',
    caption: 'Carrow Warehousing: the extra annual cost of recruiting when unemployment is low.' },
  { name: '02-robot-cell', after: '### Worked example 2: automation and the workforce', svg: brannock(),
    alt: 'Table for Brannock Packing. Labour cost falls from 552,000 pounds to 377,200 pounds with a robot packing cell, a saving of 174,800 pounds. After 60,000 pounds running costs the saving is 114,800 pounds. Payback on the 600,000 pound cell is about 5.2 years, and a net 8 posts are lost.',
    caption: 'Brannock Packing: the labour saving and payback from a robot packing cell, and the posts it removes.' },
];
