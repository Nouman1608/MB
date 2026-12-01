// Figures for IB DP Business 4.2 Marketing planning.
// Content is the lesson's own segmentation bases and segment tests; no example numbers.
import { C, t, arrow, fin, box, row } from './_ibdp-business-helpers.mjs';

export const slug = 'ib-dp-business-4-2';

function bases() {
  const o = [];
  o.push(t(450, 106, 'Four ways to divide a market into segments', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  const r1 = row(50, 126, [395, 395], [
    { title: 'Demographic', body: 'Age, gender, income, family size, occupation.', tone: 'teal', anchor: 'start' },
    { title: 'Geographic', body: 'Country, region, urban or rural, climate.', tone: 'cream', anchor: 'start' },
  ], 10);
  const y2 = 126 + r1.h + 14;
  const r2 = row(50, y2, [395, 395], [
    { title: 'Psychographic', body: 'Lifestyle, values, personality, interests.', tone: 'blue', anchor: 'start' },
    { title: 'Behavioural', body: 'Usage rate, occasion, benefits sought, loyalty.', tone: 'rust', anchor: 'start' },
  ], 10);
  o.push(r1.svg, r2.svg);
  const y3 = y2 + r2.h + 40;
  o.push(t(450, y3 - 14, 'Is a segment worth targeting? Five tests', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  const r3 = row(50, y3, [148, 148, 148, 148, 148], [
    { title: 'Measurable', body: 'Can size and spending be estimated?', tone: 'white', size: 13, tsize: 16 },
    { title: 'Substantial', body: 'Large enough to be profitable?', tone: 'white', size: 13, tsize: 16 },
    { title: 'Accessible', body: 'Can media and distribution reach it?', tone: 'white', size: 13, tsize: 16 },
    { title: 'Distinct', body: 'Do members respond differently from others?', tone: 'white', size: 13, tsize: 16 },
    { title: 'Growing or stable', body: 'Is demand rising, flat or falling?', tone: 'white', size: 13, tsize: 16 },
  ], 15);
  o.push(r3.svg);
  return fin('Segmentation bases and segment tests', o, y3 + r3.h + 30, [
    'Segment value = number of buyers × average spend.',
    'The five tests are textbook criteria, not wording from the guide.',
  ]);
}

export const figures = [
  { name: '01-segmentation-bases-and-tests', after: '## Segmentation: choosing a basis', svg: bases(),
    alt: 'Four segmentation bases: demographic (age, gender, income, family size, occupation), geographic (country, region, urban or rural, climate), psychographic (lifestyle, values, personality, interests) and behavioural (usage rate, occasion, benefits sought, loyalty). Five tests for a segment: measurable, substantial, accessible, distinct, and growing or stable. Segment value equals number of buyers times average spend.',
    caption: 'Four ways to segment a market and five tests of whether a segment is worth targeting.' },
];
